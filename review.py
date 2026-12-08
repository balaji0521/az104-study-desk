"""Apply the documented initial review and compress the extracted exhibits."""
import json,sys,re,base64,io,collections
from PIL import Image
p=sys.argv[1]; bank=json.load(open(p)); qs=bank['questions']; L='https://learn.microsoft.com/en-us/'
def review(ids,status,key,note,path):
 for i in ids:
  qs[i-1]['review']={'status':status,'key':key,'note':note,'sources':[L+x for x in path.split('|')],'date':'2026-12-08'}
review([1],'checked','C','Use a Department tag on each VM. Tags organize and classify resources without moving them.','azure/azure-resource-manager/management/tag-resources')
review([2,3],'checked','B','Use Conditional Access grant controls, not per-user MFA settings or session controls.','entra/identity/conditional-access/concept-conditional-access-grant')
review([4],'updated','A','Grant controls are the intended choice. Current controls distinguish Microsoft Entra hybrid joined devices from cloud-only Entra joined devices; the latter can be targeted with device filters or compliance as appropriate. Configure all required controls, role and location scope.','entra/identity/conditional-access/concept-conditional-access-grant')
review([5],'ambiguous','D','The CLI supports cloud-init via --custom-data; current Az PowerShell also supports supplying custom data, so D is a plausible intended answer rather than uniquely valid on current Azure.','azure/virtual-machines/custom-data')
review([6,7,8],'legacy','B','Legacy MFA usage-model scenario. Do not implement a new MFA Server deployment; use Microsoft Entra MFA and appropriate Conditional Access/licensing.','entra/identity/monitoring-health/recommendation-migrate-to-microsoft-entra-mfa')
review([9],'ambiguous','B','The intended efficient command is Start-ADSyncSyncCycle -PolicyType Delta. Initial starts a full cycle and can also synchronize the new user; the word immediately is imprecise, so do not memorize that Initial cannot sync users.','entra/identity/hybrid/connect/how-to-connect-sync-feature-scheduler')
review([10,11],'checked','B','On-premises AD replication or restarting NetLogon does not start Entra Connect synchronization. Run Start-ADSyncSyncCycle -PolicyType Delta on the sync server.','entra/identity/hybrid/connect/how-to-connect-sync-feature-scheduler')
review([12],'checked','B','RA-GRS provides a read-only secondary endpoint for supported storage services. Azure Files does not support RA-GRS.','azure/storage/common/storage-redundancy')
review([13,15],'checked','B','Use deployment history at the deployment scope to obtain the actual template, not the VM or blob container blade.','azure/azure-resource-manager/templates/deployment-history|azure/azure-resource-manager/resource-manager-export-template')
review([14],'checked','A','Open the resource group deployment history, then export or view the template of the relevant deployment.','azure/azure-resource-manager/templates/deployment-history|azure/azure-resource-manager/resource-manager-export-template')
review([16],'updated','C','If the requested size is unavailable on the current hardware cluster, deallocate all VMs in the availability set. An OS-level shutdown alone is not equivalent.','azure/virtual-machines/resize-vm')
review([17],'updated','C','Detach the data disk after stopping dependent I/O and safely unmounting or offlining it in the guest. The VM generally does not need to be shut down.','azure/virtual-machines/linux/detach-disk|azure/virtual-machines/windows/detach-disk')
review([18],'checked','D','Use the maximum fault-domain count supported in the region (up to three).','azure/virtual-machines/availability-set-overview')
review([19],'checked','B','Availability sets support up to 20 update domains.','azure/virtual-machines/availability-set-overview')
review([20],'updated','','Key Vault and appropriate deployment access are the intended selections. Enable enabledForTemplateDeployment and grant the deploy/action permission to the deploying identity; reference the secret in a secure parameter rather than embedding a password.','azure/azure-resource-manager/templates/key-vault-parameter')
review([22],'checked','B','Add-AzVhd uploads a VHD to a managed disk or blob. Additional steps are needed to make a generalized image usable for VM creation.','powershell/module/az.compute/add-azvhd')
review([23],'checked','','For a standalone Hyper-V host, the intended objects are a Recovery Services vault, Hyper-V site, and replication policy; additional prerequisites apply to the actual deployment.','azure/site-recovery/hyper-v-azure-tutorial')
review([24,25],'checked','B','Existing site-to-site connectivity indicates gateway transit is already functional. Windows point-to-site clients need a refreshed VPN client package after topology changes.','azure/vpn-gateway/vpn-gateway-about-point-to-site-routing')
review([26],'checked','A','Download and reinstall the Windows VPN profile after the VNet topology changes.','azure/vpn-gateway/vpn-gateway-about-point-to-site-routing')
review([27],'checked','C','Point-to-site VPN is intended for individual remote computers; site-to-site connects networks.','azure/vpn-gateway/point-to-site-about')
review([28],'updated','B','Use a TCP health probe on an available configured probe port, for example 59999. Port 1433 is commonly the SQL listener port, not necessarily the probe port.','azure/azure-sql/virtual-machines/windows/availability-group-manually-configure-multiple-regions')
review([29],'checked','B','Client IP session persistence does not configure the availability group listener. Configure the listener IP, probe and floating-IP load balancing rule.','azure/azure-sql/virtual-machines/windows/availability-group-manually-configure-multiple-regions')
review([30],'updated','A','Floating IP enables direct server return for the listener rule, not a stable outbound source IP as the PDF claims. Other listener configuration is still required.','azure/azure-sql/virtual-machines/windows/availability-group-manually-configure-multiple-regions')
review([31],'legacy','','The old Set-AzureStaticVNetIP cmdlet is not the current ARM method. In modern Azure set the private IP allocation to Static on the VM network interface IP configuration. The original answer E is historical.','azure/virtual-network/ip-services/virtual-networks-static-private-ip')
review([32],'checked','A','One NIC per VM is enough; the NIC IP configuration can have a private IP and an associated public IP.','azure/virtual-network/ip-services/virtual-network-network-interface-addresses')
review([33],'checked','D','One NSG can be associated with the subnet to apply common rules to the five VMs.','azure/virtual-network/network-security-groups-overview')
review([34],'updated','B','Files can be recovered on a compatible machine using a recovery script; not literally every VM is compatible, and encrypted disks and other restrictions apply.','azure/backup/backup-azure-restore-files-from-vm')
review([35],'checked','C','Restore a clean recovery point as a new VM and isolate the compromised VM.','azure/backup/backup-azure-arm-restore-vms')
review([36],'checked','B','Azure Monitor collects and analyzes metrics and logs for infrastructure health and performance.','azure/azure-monitor/fundamentals/monitor-azure-monitor')
review([38,39],'checked','B','Use guest invitations rather than regular user creation. The portal has a separate Bulk invite users operation.','entra/identity/users/users-bulk-add|azure/active-directory/b2b/tutorial-bulk-invite')
review([40],'legacy','','The old invitation cmdlet was the intended answer A, but AzureAD PowerShell is retired. Use New-MgInvitation or the current Entra guest invitation workflow.','azure/active-directory/b2b/b2b-quickstart-invite-powershell')
review([608],'checked','B','A dynamic membership rule based on the finance department attribute automatically maintains group membership. Target that group with an MFA Conditional Access policy.','entra/identity/users/groups-dynamic-membership|entra/identity/conditional-access/concept-conditional-access-users-groups')
for q in qs:
 a='\n'.join(x.get('text','') for x in q['answer']); m=re.match(r'Answer\s*:\s*([^\n]+)',a,re.I)
 if m and re.fullmatch(r'[A-H](?:\s*[,/&]?\s*[A-H])*\.?',m[1].strip()): q['sourceKey']=','.join(re.findall('[A-H]',m[1]))
 if q['review']['status']=='pending':
  tips=[]
  if 'Check retired Basic networking SKU' in q['flags']:tips.append({'note':'Basic Load Balancer and Basic public IP SKUs retired on September 30, 2025. Check whether the original question relies on them.','url':L+'lifecycle/announcements/azure-products-retirement-september-2025'})
  if 'Entra ID terminology' in q['flags']:tips.append({'note':'Azure AD is now Microsoft Entra ID. A rename alone does not prove that the answer is incorrect.','url':L+'entra/fundamentals/new-name'})
  if tips:q['review']['topicNotes']=tips
 for k in ['prompt','answer','case']:
  for item in q[k]:
   if 'image' in item and item['image'].startswith('data:image/png'):
    im=Image.open(io.BytesIO(base64.b64decode(item['image'].split(',',1)[1]))).convert('RGB'); buf=io.BytesIO(); im.save(buf,'WEBP',quality=90,method=2); item['image']='data:image/webp;base64,'+base64.b64encode(buf.getvalue()).decode()
bank['reviewDate']='2026-12-08';bank['reviewScope']='Initial question-by-question review only; remaining source answers are unverified.'
json.dump(bank,open(p,'w'),ensure_ascii=False,separators=(',',':'))
print(collections.Counter(x['review']['status'] for x in qs));print('keys',sum(bool(x['sourceKey']) for x in qs))
