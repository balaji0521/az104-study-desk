"""Extract a legally obtained copy of the source PDF for private use. Requires PyMuPDF."""
import fitz, re, json, sys, base64, collections, pathlib
p=fitz.open(sys.argv[1]); out=pathlib.Path(sys.argv[2] if len(sys.argv)>2 else 'private-bank.json')
qs=[]; current=None; section='prompt'
for pi,page in enumerate(p):
    items=[]
    for b in page.get_text('blocks',sort=True):
        if b[6]==0: items.append((b[1],0,b))
    for im in page.get_image_info():
        x,y,x1,y1=im['bbox']
        # Background boxes from the source's HTML-to-PDF renderer, not diagrams.
        if abs(x-20)<1 and abs(x1-577)<1 or abs(x-31)<1 and abs(x1-566)<1: continue
        if x1-x<30 or y1-y<12: continue
        items.append((y,1,im))
    for _,kind,item in sorted(items,key=lambda a:(a[0],a[1])):
        if kind==0:
            s=item[4].strip(); h=re.match(r'^Question:\s*(\d+)\b',s)
            if h:
                current={'id':int(h[1]),'startPage':pi+1,'endPage':pi+1,'prompt':[],'answer':[],'case':[]};qs.append(current);section='prompt';continue
            if not current: continue
            if re.match(r'^Answer\s*:',s,re.I) and section=='prompt': section='answer'
            if re.match(r'^Case Study Description:',s,re.I): section='case'
            if re.fullmatch(r'_+',s): continue
            current[section].append({'text':s,'page':pi+1}); current['endPage']=pi+1
        elif current:
            r=fitz.Rect(item['bbox']) & page.rect
            # Preserve actual table / hotspot image as it appears on the page.
            pix=page.get_pixmap(matrix=fitz.Matrix(1.6,1.6),clip=r,alpha=False)
            current[section].append({'image':'data:image/png;base64,'+base64.b64encode(pix.tobytes('png')).decode(),'page':pi+1})
            current['endPage']=pi+1
assert [x['id'] for x in qs]==list(range(1,609)), 'Unexpected question numbering'
for q in qs:
    text='\n'.join(x['text'] for x in q['prompt'] if 'text'in x); a='\n'.join(x['text'] for x in q['answer'] if 'text'in x)
    q['sourceKey']=''; m=re.match(r'Answer\s*:\s*([^\n]+)',a,re.I)
    if m and re.fullmatch(r'[A-H](?:\s*[,/& ]\s*[A-H])*\.?',m[1].strip()): q['sourceKey']=','.join(re.findall('[A-H]',m[1]))
    options=list(re.finditer(r'(?m)^\s*([A-H])\.\s+(.+?)(?=\n\s*[A-H]\.\s+|\Z)',text,re.S))
    q['options']=[{'key':m[1],'text':m[2].strip()} for m in options] if len(options)>=2 and len(set(m[1] for m in options))==len(options) else []
    q['type']='Case study' if q['case'] else 'Drag and drop' if re.search('DRAG DROP',text,re.I) else 'Hotspot' if re.search('HOTSPOT',text,re.I) else 'Yes / No' if len(q['options'])==2 and [x['text'].lower().strip('.') for x in q['options']]==['yes','no'] else 'Multiple choice' if q['options'] else 'Visual / other'
    q['flags']=[]
    if any('image'in x for x in q['prompt']+q['answer']+q['case']): q['flags'].append('Visual content')
    if not q['sourceKey']: q['flags'].append('Non-letter answer; read source exhibit')
    for pattern,label in [(r'AzureRM|AzureRm|Set-AzureStaticVNetIP|classic deployment|classic VM|classic storage|classic virtual','Legacy deployment / command'),(r'Per Authentication|Per Enabled User|MFA Server|DirSync','Legacy identity terminology / feature'),(r'Basic (?:SKU |tier )?(?:Load Balancer|public IP)|(?:Load Balancer|public IP).{0,25}Basic','Check retired Basic networking SKU'),(r'Azure AD B2C|Azure Active Directory B2C','Check B2C lifecycle'),(r'Azure Automation Update Management|Log Analytics agent|Microsoft Monitoring Agent|OMS agent','Check retired monitoring / update feature'),(r'Azure AD|Azure Active Directory','Entra ID terminology'),(r'unmanaged disks|unmanaged disk','Check unmanaged disk lifecycle')]:
        if re.search(pattern,text,re.I): q['flags'].append(label)
    q['searchText']=text[:12000]
    q['sourceLinks']=list(dict.fromkeys(re.findall(r'https?://[^\s<>]+',a)))
    q['review']={'status':'pending'}
print('Questions',len(qs),'with answers',sum(bool(q['answer']) for q in qs),'letter keys',sum(bool(q['sourceKey']) for q in qs),'types',collections.Counter(q['type'] for q in qs),'images',sum('image'in x for q in qs for k in ['prompt','answer','case'] for x in q[k]))
out.write_text(json.dumps({'version':1,'title':'AZ-104 private study bank','sourcePages':len(p),'questions':qs},ensure_ascii=False),encoding='utf-8')
