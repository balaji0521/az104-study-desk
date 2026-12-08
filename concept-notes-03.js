/* Original technical concept revision notes; not an independently verified answer key. */
window.az104ConceptNotes=Object.assign(window.az104ConceptNotes||{}, {
  "201": {
    "title": "Storage account performance",
    "explanation": "BlockBlobStorage is a premium account kind for block blobs. Standard GPv2 is the general-purpose option.",
    "tip": "Premium block blobs → BlockBlobStorage.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-account-overview"
  },
  "202": {
    "title": "AzCopy service-to-service authorization",
    "explanation": "Authenticate both ends of a blob-to-file copy. Supported source and destination authentication depends on the transfer and AzCopy version; SAS can authorize both, but modern Entra support is broader than older questions suggest.",
    "tip": "Copy = source read + destination write.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-v10"
  },
  "203": {
    "title": "Encryption scopes",
    "explanation": "An encryption scope associates a key with a container or individual blob. Create the scope before assigning it as a container default; key rotation and TLS are different operations.",
    "tip": "Different container key → encryption scope.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/encryption-scope-overview"
  },
  "204": {
    "title": "Lifecycle rule evaluation",
    "explanation": "Evaluate each blob's prefix, age and applicable actions. When several actions apply, lifecycle management chooses the least expensive action; execution is asynchronous, not an exact calendar deadline.",
    "tip": "Filter → age → action; delete beats archive.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-overview"
  },
  "205": {
    "title": "Storage ARM settings",
    "explanation": "Soft-delete retention protects deleted objects for the configured period. AllowBlobPublicAccess permits container-level anonymous access configuration but does not itself make every blob public. LRS stores three copies.",
    "tip": "Account allows public access; container actually enables it.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/anonymous-read-access-configure"
  },
  "206": {
    "title": "AzCopy upload",
    "explanation": "Use azcopy copy with --recursive for a directory and its descendants. Public read access does not authorize uploading; supply valid destination credentials.",
    "tip": "copy + recursive = directory tree transfer.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-blobs"
  },
  "207": {
    "title": "Archive lifecycle rules",
    "explanation": "For eligible block blobs use tierToArchive with an age condition and prefixMatch for the intended container. Archive has low storage cost but requires rehydration to read.",
    "tip": "Archive = cheapest storage, slow retrieval; prefix = target.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-policy-structure"
  },
  "208": {
    "title": "Zone-redundant backup",
    "explanation": "Create a supported Recovery Services vault, choose ZRS before enabling protection, then configure VM backup. Vault redundancy and backup schedule are different settings.",
    "tip": "Vault → redundancy → protect VM.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-create-recovery-services-vault"
  },
  "209": {
    "title": "Physical data import",
    "explanation": "Azure Import/Export uses shipped disk drives to load supported Azure Blob Storage and Azure Files destinations, not a SQL or Cosmos DB database directly.",
    "tip": "Ship disk → Storage, then ingest elsewhere.",
    "url": "https://learn.microsoft.com/en-us/azure/import-export/storage-import-export-service"
  },
  "210": {
    "title": "Storage Explorer capabilities",
    "explanation": "Storage Explorer manages existing storage services such as blobs, queues, tables and files. Creating an ARM storage account is a management-plane task; check the actual listed tasks and access permissions.",
    "tip": "Explorer = storage data; portal/ARM = create account.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-explorer"
  },
  "211": {
    "title": "Failover and blob permissions",
    "explanation": "Grant the appropriate blob data role for writes. For eligible geo-redundant accounts initiate account failover through redundancy settings, after considering possible loss of asynchronously replicated data.",
    "tip": "IAM = access; redundancy = regional failover.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-initiate-account-failover"
  },
  "212": {
    "title": "Storage customer-managed keys",
    "explanation": "Azure Storage CMK encryption supports RSA and RSA-HSM keys of 2048, 3072 or 4096 bits in supported vaults. The identity needs the required cryptographic permissions.",
    "tip": "Storage CMK → RSA family, not EC.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/customer-managed-keys-overview"
  },
  "213": {
    "title": "Keys vs SAS vs RBAC",
    "explanation": "Account keys can authorize broad storage data access when shared-key access is enabled. A SAS grants only the service, resource types and permissions encoded in it. Entra data roles are a separate authorization path.",
    "tip": "Account key = broad; SAS = bounded; RBAC = identity.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-sas-overview"
  },
  "214": {
    "title": "Stored access policies and immutability",
    "explanation": "A container can have up to five stored access policies. Legal holds and time-based immutability are different WORM protections; check policy scope and version-level features before counting policies.",
    "tip": "Five stored policies per container; WORM is separate.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/immutable-storage-overview"
  },
  "215": {
    "title": "Import/Export destinations",
    "explanation": "Physical imports can populate Azure Blob Storage or Azure Files. A database and a VM are not direct data targets of the import job.",
    "tip": "Offline import lands in storage.",
    "url": "https://learn.microsoft.com/en-us/azure/import-export/storage-import-export-service"
  },
  "216": {
    "title": "Lifecycle action precedence",
    "explanation": "When multiple lifecycle actions are simultaneously eligible, deletion takes precedence over tiering. Rules run asynchronously; determine eligibility using the actual exhibit.",
    "tip": "Delete > archive > cool in cost precedence.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-overview"
  },
  "217": {
    "title": "Lifecycle and archive compatibility",
    "explanation": "Lifecycle policy support does not guarantee archive support. Archive requires eligible standard blob accounts and supported redundancy; premium block blobs and zone-redundant configurations have restrictions.",
    "tip": "Policy support ≠ archive eligibility.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview"
  },
  "218": {
    "title": "Import jobs",
    "explanation": "Use Azure Blob Storage as a direct physical disk import destination when appropriate. Data Factory moves and transforms data through pipelines; it is not a physical disk import target.",
    "tip": "Import/Export → storage; ADF → pipeline.",
    "url": "https://learn.microsoft.com/en-us/azure/import-export/storage-import-export-service"
  },
  "219": {
    "title": "Last modification age",
    "explanation": "For current block blobs, daysAfterModificationGreaterThan selects objects whose last modification age exceeds the threshold. Set tierToCool and filter the intended container.",
    "tip": "Not updated → modification age, not creation age.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-policy-structure"
  },
  "220": {
    "title": "Storage Sync Service distinction",
    "explanation": "Azure File Sync coordinates synchronization between Windows Servers and Azure file shares. Its service object does not directly store imported files.",
    "tip": "Sync Service orchestrates; share stores data.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/file-sync/file-sync-planning"
  },
  "221": {
    "title": "SMB Multichannel",
    "explanation": "SMB Multichannel uses multiple network connections to improve throughput and resilience on supported Azure Files SSD shares and clients. For cost, choose compatible redundancy without unnecessary geo replication.",
    "tip": "SMB Multichannel → supported SSD file share.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-smb-multichannel-performance"
  },
  "222": {
    "title": "File import",
    "explanation": "A physical import job can load an Azure file share. Azure File Sync is optional and is a separate synchronization service.",
    "tip": "Import to share, not sync service.",
    "url": "https://learn.microsoft.com/en-us/azure/import-export/storage-import-export-service"
  },
  "223": {
    "title": "Azure ABAC",
    "explanation": "Azure role assignment conditions support eligible Blob and Queue Storage data actions. Conditions refine access granted by a role; they are not standalone role assignments.",
    "tip": "RBAC grants; ABAC narrows by attributes.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/conditions-overview"
  },
  "224": {
    "title": "AKS networking",
    "explanation": "AKS can use an existing supported VNet/subnet or a new network. Check subnet permissions, IP capacity, network plugin, route table and regional requirements; older kubenet designs are being phased out.",
    "tip": "Cluster region + subnet + IP capacity + routing.",
    "url": "https://learn.microsoft.com/en-us/azure/aks/concepts-network"
  },
  "225": {
    "title": "VM extension provisioning",
    "explanation": "A DSC extension can apply configuration on provisioned machines; publishing a DSC package alone does not execute it. For modern designs consider Custom Script Extension or Machine Configuration, as appropriate.",
    "tip": "Publish = stage; extension = apply.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/extensions/dsc-overview"
  },
  "226": {
    "title": "Storage routing preference",
    "explanation": "Microsoft network routing and internet routing affect the path and potentially egress cost. Routing preference is separate from replication and regional data placement; compare actual endpoints and traffic paths.",
    "tip": "Routing preference = traffic path, not copy location.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/network-routing-preference"
  },
  "227": {
    "title": "Maximum RSA key size",
    "explanation": "For Azure Storage CMK choose a supported RSA or RSA-HSM key, with 4096 bits the maximum among the supported RSA sizes. Do not confuse key length with the storage data encryption algorithm.",
    "tip": "RSA wraps storage encryption keys; AES encrypts data.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/customer-managed-keys-overview"
  },
  "228": {
    "title": "Blob tag-based access",
    "explanation": "An Azure RBAC condition can constrain supported blob data actions by blob index tags. A stored access policy controls SAS restrictions, not attribute-based role access.",
    "tip": "Tags + RBAC condition = tag-aware authorization.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/conditions-overview"
  },
  "229": {
    "title": "Encryption scope targets",
    "explanation": "Azure Storage encryption scopes apply at the blob or blob-container level, including supported Data Lake Storage scenarios. They are not general per-queue, table or SMB-share scopes.",
    "tip": "Encryption scope → blob/container.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/encryption-scope-overview"
  },
  "230": {
    "title": "Custom role actions",
    "explanation": "Storage account configuration is a control-plane read operation; VNet administration uses the specific virtualNetworks actions. Avoid broad wildcards across unrelated providers and distinguish Actions from DataActions.",
    "tip": "Configuration = Actions; contents = DataActions.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/role-definitions"
  },
  "231": {
    "title": "Import to file shares",
    "explanation": "Azure Files is a supported physical import destination. Azure SQL and Data Factory are not direct disk-shipping job targets.",
    "tip": "File import → Azure Files.",
    "url": "https://learn.microsoft.com/en-us/azure/import-export/storage-import-export-service"
  },
  "232": {
    "title": "Managed disk resilience",
    "explanation": "Supported ZRS managed disks replicate across zones. Read-only host caching avoids write-cache data-loss risk but workload latency, disk type and caching compatibility must be evaluated.",
    "tip": "ZRS = zone resilience; read-only cache = no cached writes.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/disks-redundancy"
  },
  "233": {
    "title": "Guest disk encryption and KEK",
    "explanation": "Legacy Azure Disk Encryption uses BitLocker or dm-crypt inside the VM. A Key Vault KEK wraps the disk encryption secret; the vault needs the appropriate disk-encryption configuration. ADE retires in September 2028.",
    "tip": "KEK wraps a key; it does not directly replace volume encryption.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/windows/disk-encryption-overview"
  },
  "234": {
    "title": "Disk encryption layers",
    "explanation": "Guest volume encryption differs from server-side encryption and encryption at host. For the historical requirement of maintaining guest encryption outside Azure, reason about BitLocker/dm-crypt rather than treating host encryption as portable. ADE is scheduled to retire in 2028.",
    "tip": "Inside guest = volume encryption; at host = host data path.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/disk-encryption-migrate"
  },
  "235": {
    "title": "SAS direct object reads",
    "explanation": "For an account SAS, object resource type and Read permission allow eligible reads by object name. HTTPS-only reduces exposure; prefer a blob-scoped delegation SAS for a particular blob.",
    "tip": "Read by name → object + read; secure → HTTPS.",
    "url": "https://learn.microsoft.com/en-us/rest/api/storageservices/create-account-sas"
  },
  "236": {
    "title": "SAS protocol and scope",
    "explanation": "A container-scoped SAS can grant read access to its contents and restrict allowed protocols. HTTP is insecure for bearer credentials; use HTTPS-only unless the scenario explicitly requires both.",
    "tip": "SAS = resource + permission + expiry + protocol.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-sas-overview"
  },
  "237": {
    "title": "Data Lake storage design",
    "explanation": "Hierarchical namespace enables Data Lake Storage directory semantics. Choose supported geo redundancy for secondary-region replication and a suitable online access tier based on access frequency.",
    "tip": "HNS = directories; GRS = secondary region; cool = infrequent.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/data-lake-storage-namespace"
  },
  "238": {
    "title": "Versions and snapshots",
    "explanation": "Lifecycle actions for current blobs, previous versions and snapshots have separate rule sections and age properties. Read each rule target; enabling versioning does not itself transition snapshots.",
    "tip": "Current ≠ version ≠ snapshot; check action section.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-policy-structure"
  },
  "239": {
    "title": "Redundancy migration",
    "explanation": "ZRS conversion depends on the actual account kind, region and source redundancy. Check supported conversion paths; do not assume every GRS account must always pass through LRS.",
    "tip": "Check kind + region + migration path.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/redundancy-migration"
  },
  "240": {
    "title": "Storage Explorer platforms",
    "explanation": "Storage Explorer runs on supported desktop Windows, macOS and Linux distributions. Check the actual device OS and version rather than assuming mobile support.",
    "tip": "Desktop Windows / macOS / Linux.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-explorer"
  },
  "241": {
    "title": "Storage copy counts",
    "explanation": "LRS and ZRS use three primary-region copies; geo-redundant designs add three copies in a secondary region. Inspect the selected redundancy setting in the exhibit.",
    "tip": "L/Z = 3 primary copies; geo = 3 + 3.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy"
  },
  "242": {
    "title": "Blob inventory",
    "explanation": "An inventory rule can select block blobs with prefixMatch, produce CSV, run daily and write reports to an eligible destination container. Include the container name in the prefix where required.",
    "tip": "Inventory = filter + format + frequency + destination.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/blob-inventory"
  },
  "243": {
    "title": "List and download SAS",
    "explanation": "For least privilege on a particular container, issue a container-scoped service or user delegation SAS with Read and List. With an account SAS, listing needs container type and reading blob contents needs object type; account SAS cannot scope to one named container.",
    "tip": "List = container enumeration; read = blob object.",
    "url": "https://learn.microsoft.com/en-us/rest/api/storageservices/create-account-sas"
  },
  "244": {
    "title": "Multiple lifecycle rules",
    "explanation": "A rule without a prefix may match broadly. Compare every rule's age and filter against both blobs; deletion or archive can take precedence over cool. Processing is not guaranteed at an exact date.",
    "tip": "All matching rules count; cheapest eligible action wins.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-overview"
  },
  "245": {
    "title": "Public access and shared key",
    "explanation": "Anonymous blob access needs both account permission and the actual container public-access setting. Disabling Shared Key blocks key-based authorization, subject to supported service behavior. Storage Account Contributor is not automatically an identity data role.",
    "tip": "Account permits; container exposes; data role authorizes.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/anonymous-read-access-configure"
  },
  "246": {
    "title": "Azure Files hybrid authorization",
    "explanation": "AD DS identity-based SMB access requires supported authentication plus share authorization and ACLs. Individual Entra sync is not always necessary if a synced group or default share-level permission applies.",
    "tip": "SMB Kerberos → share permission → ACL.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-identity-assign-share-level-permissions"
  },
  "247": {
    "title": "Default share-level permissions",
    "explanation": "Default share-level permissions can grant eligible authenticated AD DS identities access without individual Entra synchronization. File and directory ACLs still matter; do not reject an unsynced user solely for being unsynced.",
    "tip": "Default share permission can bypass individual sync, not Kerberos or ACLs.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-identity-assign-share-level-permissions"
  },
  "248": {
    "title": "ZRS eligibility",
    "explanation": "Compare actual storage kinds, selected redundancy and regional availability. A storage account's name or resource-group location does not establish whether migration is supported.",
    "tip": "Redundancy compatibility comes from account properties.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/redundancy-migration"
  },
  "249": {
    "title": "Storage key operator role",
    "explanation": "Reader and Data Access can list keys but does not grant regeneration. The Storage Account Key Operator Service Role includes list and regenerate actions. Access keys are powerful credentials.",
    "tip": "List + regenerate → Key Operator.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/storage"
  },
  "250": {
    "title": "ACR geo-replication",
    "explanation": "Azure Container Registry geo-replication is a Premium tier capability. Upgrade the registry tier before adding supported replicas; admin-user activation is unrelated.",
    "tip": "ACR geo-replication → Premium.",
    "url": "https://learn.microsoft.com/en-us/azure/container-registry/container-registry-geo-replication"
  },
  "251": {
    "title": "Stored access policy quota",
    "explanation": "Count existing and planned stored access policies against the maximum of five per container. A legal hold does not consume a stored access policy slot.",
    "tip": "Remaining = 5 minus stored access policies.",
    "url": "https://learn.microsoft.com/en-us/rest/api/storageservices/define-stored-access-policy"
  },
  "252": {
    "title": "ADE VM compatibility",
    "explanation": "Check each VM's operating system, disk layout, SKU and unsupported features such as applicable Write Accelerator configurations. The old scenario uses ADE and KEK; current designs should consider encryption at host and migration.",
    "tip": "Encryption choice → supported VM + disk + key model.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/windows/disk-encryption-overview"
  },
  "253": {
    "title": "Hierarchical storage",
    "explanation": "Azure Files has actual directory hierarchy. Blob Storage with hierarchical namespace supports directory semantics; a flat blob namespace can simulate folders with prefixes but is not the same thing.",
    "tip": "Files = directories; HNS = real blob directories; flat = prefixes.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/data-lake-storage-namespace"
  },
  "254": {
    "title": "Azure CLI vs kubectl",
    "explanation": "az aks manages the Azure AKS resource and can retrieve credentials. kubectl apply sends a Kubernetes YAML manifest to the cluster API.",
    "tip": "az aks = cluster resource; kubectl = workloads.",
    "url": "https://learn.microsoft.com/en-us/azure/aks/learn/quick-kubernetes-deploy-cli"
  },
  "255": {
    "title": "Kubernetes manifest deployment",
    "explanation": "After obtaining credentials and selecting the right context, run kubectl apply -f manifest.yaml to create or update objects declared in a manifest.",
    "tip": "Credentials → context → kubectl apply.",
    "url": "https://learn.microsoft.com/en-us/azure/aks/learn/quick-kubernetes-deploy-cli"
  },
  "256": {
    "title": "AzCopy vs Kubernetes deployment",
    "explanation": "AzCopy copies storage data; copying a YAML file is not applying a Kubernetes object. Use a Kubernetes client and API permissions.",
    "tip": "AzCopy moves bytes; kubectl creates objects.",
    "url": "https://learn.microsoft.com/en-us/azure/aks/learn/quick-kubernetes-deploy-cli"
  },
  "257": {
    "title": "Windows guest log alerts",
    "explanation": "Use Azure Monitor Agent with a data collection rule to send Windows System events to Log Analytics; use a log search alert with a count threshold over one hour. The old Microsoft Monitoring Agent is retired.",
    "tip": "AMA → DCR → workspace → KQL alert.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/agents/azure-monitor-agent-overview"
  },
  "258": {
    "title": "VM VNet migration",
    "explanation": "Moving a resource group does not move a VM to another VNet. A supported recreation can preserve the OS disk and use a NIC in the target VNet; preserve required disks and backups before deleting anything.",
    "tip": "Keep disk → recreate VM with target VNet NIC.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/windows/create-vm-specialized"
  },
  "259": {
    "title": "ARM secret parameters",
    "explanation": "Use a secure parameter and Key Vault secret reference rather than writing a password in a template. Enable the required template deployment setting and grant the deployer appropriate permissions.",
    "tip": "Template stores reference; vault stores secret.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/key-vault-parameter"
  },
  "260": {
    "title": "App Service plan compatibility",
    "explanation": "Match app runtime OS, region and plan capabilities. Modern .NET can run on Windows or Linux; classic .NET Framework requires Windows. Apps cannot simply use a plan in a different region.",
    "tip": "Plan compatibility = OS + region + tier.",
    "url": "https://learn.microsoft.com/en-us/azure/app-service/overview-hosting-plans"
  },
  "261": {
    "title": "Autoscale math",
    "explanation": "Apply the configured scale rule to the current instance count, respecting min/max bounds and cooldown. A scale-out adds instances; scale-in removes them.",
    "tip": "New count = clamp(current ± step, min, max).",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/autoscale/autoscale-overview"
  },
  "262": {
    "title": "VMSS Custom Script Extension",
    "explanation": "Provide a reachable installation script and declare the extension in the scale set VM profile. New instances run the provisioning extension; plan safe updates for existing instances.",
    "tip": "Script URL + extensionProfile = repeatable setup.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/tutorial-install-apps-template"
  },
  "263": {
    "title": "Install Kubernetes CLI",
    "explanation": "az aks install-cli installs the Kubernetes CLI locally; az aks get-credentials configures cluster credentials separately. Verify context before running kubectl.",
    "tip": "install-cli → get-credentials → kubectl.",
    "url": "https://learn.microsoft.com/en-us/azure/aks/learn/quick-kubernetes-deploy-cli"
  },
  "264": {
    "title": "State Configuration sequence",
    "explanation": "Legacy Automation State Configuration imports DSC source, compiles node configuration and assigns it to nodes. It retires September 30, 2027; plan migration to Azure Machine Configuration.",
    "tip": "Import → compile MOF → assign node.",
    "url": "https://learn.microsoft.com/en-us/azure/automation/automation-dsc-getting-started"
  },
  "265": {
    "title": "ARM resource location",
    "explanation": "Read the resource's location expression. If hard-coded, change that resource property; if it references a variable or parameter, change the referenced input. The deployment metadata location is not a universal override.",
    "tip": "Follow location expression to its actual value.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/template-syntax"
  },
  "266": {
    "title": "Deployment slot availability",
    "explanation": "Deployment slots require supported App Service tiers such as Standard, Premium or Isolated. Upgrade the plan tier when slots are unavailable; adding instances does not unlock features.",
    "tip": "Scale up = feature tier; scale out = instance count.",
    "url": "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
  },
  "267": {
    "title": "Maintenance capacity",
    "explanation": "Compute surviving capacity from update-domain distribution and the applicable maintenance/upgrade policy. A scale set instance count alone is not a universal guarantee of minimum available VMs.",
    "tip": "Surviving capacity = total minus maximum unavailable.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-upgrade-policy"
  },
  "268": {
    "title": "Guest event collection",
    "explanation": "A Windows event subscription alone does not make VM guest logs queryable in Azure Monitor. Collect the System event log through AMA and a DCR, then configure a log search alert.",
    "tip": "Guest log → AMA/DCR → query → alert.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/vm/data-collection"
  },
  "269": {
    "title": "Subscription move vs redeploy",
    "explanation": "Changing subscription changes the management scope, not the underlying compute host. A VM redeploy operation moves it to a new host and restarts it.",
    "tip": "Move scope ≠ move host; redeploy = host relocation.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/redeploy-to-new-node"
  },
  "270": {
    "title": "VM redeployment",
    "explanation": "Redeploy moves a VM to a new Azure host. Expect downtime and potential loss of temporary disk data; dynamic addresses may change, while persistent disks and supported configuration remain.",
    "tip": "Redeploy = new host + restart; temp data at risk.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/redeploy-to-new-node"
  },
  "271": {
    "title": "Update management vs host maintenance",
    "explanation": "Update management schedules or assesses OS patches. It does not force the VM onto another physical host. Use the supported redeploy operation for host relocation.",
    "tip": "Patch management ≠ host migration.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/redeploy-to-new-node"
  },
  "272": {
    "title": "App Service custom domain",
    "explanation": "Configure the requested DNS mapping and domain verification records, then bind the custom hostname to the web app. TLS certificate binding is a separate follow-up step.",
    "tip": "DNS → verify/bind hostname → TLS.",
    "url": "https://learn.microsoft.com/en-us/azure/app-service/app-service-web-tutorial-custom-domain"
  },
  "273": {
    "title": "RG move and VNet",
    "explanation": "A resource-group move leaves the existing network connection unchanged. VM NICs must belong to the same VNet; adding a NIC in an unrelated VNet is not a normal migration.",
    "tip": "RG is management scope; VNet is connectivity.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-network-interface-vm"
  },
  "274": {
    "title": "VM recreation with retained disk",
    "explanation": "To migrate to another VNet, a supported approach is to preserve the OS/data disks, recreate the VM with the correct target NIC, and validate the application. Confirm delete options before removal.",
    "tip": "Retain disk; recreate compute and network.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/windows/create-vm-specialized"
  },
  "275": {
    "title": "NIC attachment constraints",
    "explanation": "Deallocating a VM may enable supported NIC changes, but it does not remove the requirement that attached NICs belong to the same VNet. Use a supported VNet migration process.",
    "tip": "Deallocated ≠ arbitrary cross-VNet NIC attachment.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-network-interface-vm"
  },
  "276": {
    "title": "VM quota calculation",
    "explanation": "Check both total regional vCPU quota and per-family vCPU quota. Allocated and deallocated VMs count against vCPU quota; capacity availability is a separate constraint.",
    "tip": "Both quotas must pass: regional AND family.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/quotas"
  },
  "277": {
    "title": "Update domain distribution",
    "explanation": "When VMs are distributed across a known number of update domains, calculate the largest affected group using ceiling(instance count / domains) under even distribution. For fault domains, apply the same reasoning to the actual layout.",
    "tip": "Maximum group size ≈ ceiling(VMs/domains).",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/availability-set-overview"
  },
  "278": {
    "title": "Public AKS application endpoint",
    "explanation": "Expose workloads through a supported public LoadBalancer service or ingress frontend. Public DNS should point to the application frontend address, not an internal pod or service CIDR address.",
    "tip": "Public DNS → public ingress/load-balancer frontend.",
    "url": "https://learn.microsoft.com/en-us/azure/aks/load-balancer-standard"
  },
  "279": {
    "title": "Shared App Service plan",
    "explanation": "Compatible web apps can share one plan's compute resources, reducing dedicated plan costs. They also share capacity, so verify region, OS and workload sizing.",
    "tip": "Many compatible apps → one shared plan.",
    "url": "https://learn.microsoft.com/en-us/azure/app-service/overview-hosting-plans"
  },
  "280": {
    "title": "ACI ARM networking",
    "explanation": "Inspect the actual container group's ipAddress type, ports and subnet configuration. Public IP with an exposed port permits reachable traffic subject to app configuration; private deployment requires appropriate connectivity.",
    "tip": "Public/private address + port + application listener.",
    "url": "https://learn.microsoft.com/en-us/azure/container-instances/container-instances-overview"
  },
  "281": {
    "title": "VM resizing downtime",
    "explanation": "Resizing a VM normally restarts it and may require deallocation if target capacity is unavailable. Adding a supported data disk or extension may not require reboot, but extension behavior varies.",
    "tip": "Resize compute → expect restart.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/resize-vm"
  },
  "282": {
    "title": "Safe deployment slots",
    "explanation": "Deploy the update to a nonproduction slot, test it, and swap with production after validation. Slot-specific settings and warm-up need attention.",
    "tip": "Deploy staging → test → swap.",
    "url": "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
  },
  "283": {
    "title": "Current flow logs",
    "explanation": "New NSG flow logs cannot be created since June 30, 2025; use virtual network flow logs for new supported network traffic logging. Configure Network Watcher, storage and required provider permissions.",
    "tip": "Flow logs = traffic records; Connection Monitor = active tests.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/vnet-flow-logs-overview"
  },
  "284": {
    "title": "VMSS orchestration",
    "explanation": "Current VM scale sets support Flexible and Uniform orchestration. Deploy the scale set with the desired initial instance count rather than creating separate VMs manually. Old orchestration labels are not current defaults.",
    "tip": "VMSS = fleet definition + desired capacity.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-orchestration-modes"
  },
  "285": {
    "title": "App Service OS separation",
    "explanation": "A plan's OS is fixed. Group apps by compatible OS and region; classic ASP.NET Framework requires Windows, while supported Ruby and other runtimes may use Linux. Verify current runtime support.",
    "tip": "Windows and Linux apps need separate plans.",
    "url": "https://learn.microsoft.com/en-us/azure/app-service/overview-hosting-plans"
  },
  "286": {
    "title": "Budgets and notifications",
    "explanation": "Budget alerts notify configured recipients or trigger configured action groups; they do not automatically stop VMs. Automation must be explicitly configured for any shutdown action.",
    "tip": "Budget = alert, not spending cap.",
    "url": "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets"
  },
  "287": {
    "title": "ARM deployment timestamps",
    "explanation": "Resource-group deployment history shows deployment times and operations. Programmatic deployment settings are not the history view; individual resource creation timestamps may need operation or resource metadata.",
    "tip": "RG → Deployments → time and operations.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deployment-history"
  },
  "288": {
    "title": "VM network migration",
    "explanation": "Powering off a VM or changing administrative scope does not move its network across VNets. Preserve relevant disks and recreate the VM with a target VNet NIC when using that migration method.",
    "tip": "Same VNet NIC rule; recreate for target VNet.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-network-interface-vm"
  },
  "289": {
    "title": "Entra joined device local admins",
    "explanation": "In a normal Entra join, the joining user and applicable Global Administrator and Entra Joined Device Local Administrator roles receive local admin rights, unless provisioning configuration changes this behavior. Read the actual user-role table.",
    "tip": "Joiner + designated directory admin roles; not every user.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/devices/assign-local-admin"
  },
  "290": {
    "title": "App Service moves and locks",
    "explanation": "App Service resource moves have dependency and subscription requirements. A ReadOnly lock can block applicable move operations; changing a resource group does not change the app region.",
    "tip": "Move management scope ≠ migrate region; check locks.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/move-limitations/app-service-move-limitations"
  },
  "291": {
    "title": "Policy tag inheritance",
    "explanation": "A resource group tag does not automatically propagate to resources. Append adds applicable tags to new or updated resource requests; existing resources need appropriate modify/remediation where supported.",
    "tip": "Existing RG keeps tags; new resource gets applicable policy tags.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-policies"
  },
  "292": {
    "title": "Alert notification limits",
    "explanation": "Azure Monitor action groups have channel-specific rate limits, so alert evaluations and delivered notifications are not equivalent. Evaluate the current email/SMS limits, stateful alert behavior and actual action-group settings.",
    "tip": "Triggered alerts ≠ delivered messages; rate limits apply.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/action-groups"
  },
  "293": {
    "title": "Recovery Services vault region",
    "explanation": "For Azure VM backup, match supported vault and VM region/subscription requirements. Resource-group location metadata and VM region are separate; inspect actual VM locations.",
    "tip": "Backup vault follows VM region, not RG name.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-support-matrix-iaas"
  },
  "294": {
    "title": "AKS cluster autoscaler",
    "explanation": "Configure cluster autoscaler through supported Azure CLI or portal node-pool settings. It scales nodes in response to schedulable workload needs, unlike HPA which scales pods.",
    "tip": "Cluster autoscaler = nodes; HPA = pods.",
    "url": "https://learn.microsoft.com/en-us/azure/aks/cluster-autoscaler"
  },
  "295": {
    "title": "Container image delivery",
    "explanation": "Authenticate to ACR, tag and push an existing local image, and ensure AKS has pull permission. Deploy a manifest referencing the registry image. ACR build is an alternative way to build and publish an image.",
    "tip": "Build → tag → push → pull → deploy.",
    "url": "https://learn.microsoft.com/en-us/azure/aks/cluster-container-registry-integration"
  },
  "296": {
    "title": "Proximity placement groups",
    "explanation": "A proximity placement group constrains compute placement for low latency. Match actual VMSS region and supported placement requirements, not just the resource group's region.",
    "tip": "PPG = physical proximity; actual compute region matters.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/proximity-placement-groups"
  },
  "297": {
    "title": "Resource providers vs history",
    "explanation": "Resource providers control registered service namespaces and resource types. They do not show when a template deployment occurred. Use deployment history and operation details.",
    "tip": "Providers = available resource types; deployments = history.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deployment-history"
  },
  "298": {
    "title": "Exported template vs history",
    "explanation": "Exporting an automation script/template describes deployable configuration and may not reproduce the original deployment exactly. Deployment history contains the original recorded deployment and timestamp.",
    "tip": "Export = configuration; history = past deployment.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/export-template-portal"
  },
  "299": {
    "title": "Deployment history",
    "explanation": "Open the resource group's Deployments blade to inspect recorded template deployments, timestamps and operations. For precise individual creation events, use relevant operation details or available logs.",
    "tip": "RG → Deployments → operations.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deployment-history"
  },
  "300": {
    "title": "Modern Linux monitoring",
    "explanation": "Linux Diagnostics Extension (LAD) retired March 31, 2026. Use Azure Monitor Agent with data collection rules for supported guest logs and performance counters; platform metrics are separate.",
    "tip": "LAD/WAD → AMA + DCR.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/agents/azure-monitor-agent-overview"
  }
});
