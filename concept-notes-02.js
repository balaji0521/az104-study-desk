/* Original technical concept revision notes; not an exam answer key. */
window.az104ConceptNotes=Object.assign(window.az104ConceptNotes||{}, {
  "101": {
    "title": "Tenant boundaries",
    "explanation": "An administrator's role in one Entra tenant does not automatically grant user-management permission in another. Establish the identity and role in the target tenant; User Administrator can manage ordinary users.",
    "tip": "New tenant = new identity and role boundary.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/permissions-reference"
  },
  "102": {
    "title": "Custom role scope",
    "explanation": "AssignableScopes determines where a custom Azure role is available for assignment. Include the relevant subscriptions or an appropriate management group, then assign the role at the desired scope.",
    "tip": "AssignableScopes = where it can be assigned; assignment = where it works.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/custom-roles"
  },
  "103": {
    "title": "Blob data permissions",
    "explanation": "Storage Blob Data Contributor allows reading, writing and deleting blob data. It does not inherently grant storage firewall administration or role delegation. Evaluate any other roles shown in the exhibit.",
    "tip": "Blob Data Contributor = contents, not account configuration.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/storage"
  },
  "104": {
    "title": "KQL filtering",
    "explanation": "KQL pipes table output to operators. Use Event | where EventType == \"Error\" for an exact field match, or search for broader text matches. The operator 'is' is not the KQL equality operator.",
    "tip": "Table | where Column == value.",
    "url": "https://learn.microsoft.com/en-us/azure/data-explorer/kusto/query/where-operator"
  },
  "105": {
    "title": "App Service deployment permissions",
    "explanation": "Use a narrowly scoped application management role when deploying with Entra credentials. Website Contributor manages websites rather than granting all subscription permissions; deployment tooling must support the chosen authentication method.",
    "tip": "Website scope + deployment rights, not Owner.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/web-and-mobile"
  },
  "106": {
    "title": "Bulk guest invitations",
    "explanation": "Use the current bulk invitation CSV template for B2B guests. Supply the required email and redirect URL fields before upload; names and emails alone may need reformatting.",
    "tip": "Guest = invite; follow the required CSV schema.",
    "url": "https://learn.microsoft.com/en-us/entra/external-id/tutorial-bulk-invite"
  },
  "107": {
    "title": "Custom role cloning",
    "explanation": "Azure RBAC roles and Entra directory roles are separate systems. Azure custom role creation can start from an existing Azure role; Entra custom-role cloning has its own supported source rules.",
    "tip": "Clone within the same role system; never mix directory and resource roles.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/custom-roles-portal"
  },
  "108": {
    "title": "Storage access delegation",
    "explanation": "Prefer storage data roles for actual content access and a scoped role with roleAssignments/write for granting access. Reader and Data Access can expose account keys and is not truly read-only data access.",
    "tip": "Read contents = data role; delegate = authorization role.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/storage"
  },
  "109": {
    "title": "Service tags",
    "explanation": "AzureKeyVault is a service tag representing service IP ranges. Use it in a suitable outbound NSG rule; network reachability does not replace vault authentication or firewall settings.",
    "tip": "Service tag = Microsoft-managed IP prefixes.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/service-tags-overview"
  },
  "110": {
    "title": "Group-based licensing",
    "explanation": "Licenses assigned to a group reach eligible direct user members. Nested group members are not licensed through the outer group; direct licenses are separate.",
    "tip": "License inheritance stops at nested groups.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/users/licensing-group-advanced"
  },
  "111": {
    "title": "External identity lifecycle",
    "explanation": "Entitlement management access packages control eligibility and expiration. External-user lifecycle settings separately determine blocking and deletion after the last assignment ends. Read each exhibit setting.",
    "tip": "Package expires first; guest lifecycle cleanup is separate.",
    "url": "https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-external-users"
  },
  "112": {
    "title": "Role delegation",
    "explanation": "To grant Reader on a VNet, a user needs the role-assignment write permission at that VNet or ancestor scope. Ordinary Reader and Network Contributor lack it.",
    "tip": "Manage access = roleAssignments/write.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/role-assignments-portal"
  },
  "113": {
    "title": "Group membership and RBAC",
    "explanation": "Azure RBAC can recognize transitive security-group membership. Do not confuse this with group licensing, which does not process nested groups; Microsoft 365 groups have different nesting rules.",
    "tip": "RBAC nesting and license nesting are different rules.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/overview"
  },
  "114": {
    "title": "Least privilege for delegation",
    "explanation": "An access-management role at VNet scope avoids granting unnecessary resource-management rights. Owner can also grant roles but is broader.",
    "tip": "Delegate narrowly at the VNet, not entire subscription.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/privileged"
  },
  "115": {
    "title": "Private Link",
    "explanation": "A storage private endpoint gives the service a private IP in a VNet. Configure the relevant storage subresource and private DNS; clients still need permission.",
    "tip": "Private endpoint = private IP + DNS + authorization.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-private-endpoints"
  },
  "116": {
    "title": "Effective role scopes",
    "explanation": "Permissions at resource group or subscription scope can inherit downward. A role assigned only to an NSG does not authorize changes to a separate NIC or storage account.",
    "tip": "Draw scope tree before deciding what is allowed.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/scope-overview"
  },
  "117": {
    "title": "Access administrator",
    "explanation": "User Access Administrator or Role Based Access Control Administrator can manage role assignments at their assigned scope. Review available options and conditions.",
    "tip": "Access admin delegates; Network Contributor configures networking.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/privileged"
  },
  "118": {
    "title": "Management group inheritance",
    "explanation": "A role on a management group applies to its descendant subscriptions; a role on a subscription does not extend to siblings. Add all applicable permissions from direct and group assignments.",
    "tip": "MG → subscription → RG → resource.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/scope-overview"
  },
  "119": {
    "title": "Azure Files SMB identity",
    "explanation": "Configure a supported identity source for SMB, then grant share-level permissions and filesystem ACLs. The RBAC assignment alone does not establish SMB authentication.",
    "tip": "Identity source → share permission → file ACL.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-active-directory-overview"
  },
  "120": {
    "title": "Assigning roles",
    "explanation": "Role assignment permission is independent of security monitoring or network management. Grant the smallest suitable access-management role at the required scope.",
    "tip": "Reader views; access administrator assigns.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/role-assignments-portal"
  },
  "121": {
    "title": "Inherited licenses",
    "explanation": "A group-inherited license is managed through its source group rather than removed independently from a member. Additional direct licenses can coexist; nested members do not inherit licenses.",
    "tip": "Inherited license → change group or membership.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/users/licensing-group-advanced"
  },
  "122": {
    "title": "Hybrid user attributes",
    "explanation": "For conventional synchronized accounts, many profile attributes are controlled by on-premises AD. Usage location is used for cloud licensing; check the current source of authority and sync configuration.",
    "tip": "Synced profile → source AD; usage location → licensing.",
    "url": "https://learn.microsoft.com/en-us/entra/fundamentals/how-to-create-delete-users"
  },
  "123": {
    "title": "Graph user creation",
    "explanation": "New-MgUser creates directory users; New-MgInvitation creates the supported B2B invitation flow for external collaborators.",
    "tip": "Create member versus invite guest.",
    "url": "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.identity.signins/new-mginvitation"
  },
  "124": {
    "title": "Graph invitations",
    "explanation": "For bulk automation, iterate over validated CSV rows and create Graph invitations with email, redirect URL and appropriate permissions.",
    "tip": "CSV loop + New-MgInvitation.",
    "url": "https://learn.microsoft.com/en-us/entra/external-id/b2b-quickstart-invite-powershell"
  },
  "125": {
    "title": "Network Contributor boundaries",
    "explanation": "Network Contributor can manage networking but not normally grant Azure roles. Access delegation needs explicit authorization permissions.",
    "tip": "Network Contributor ≠ User Access Administrator.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/networking"
  },
  "126": {
    "title": "RBAC scope selection",
    "explanation": "If only one virtual network needs delegated access, choose that scope rather than the whole resource group or subscription when possible.",
    "tip": "Least privilege = smallest role + smallest scope.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/scope-overview"
  },
  "127": {
    "title": "Modern AzCopy authentication",
    "explanation": "Current AzCopy supports Entra authorization for blob and supported Azure Files operations, as well as SAS. Older statements that Files requires SAS exclusively are outdated; check permissions and version.",
    "tip": "AzCopy = Entra token or SAS for supported operations.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-authorize-user-identity"
  },
  "128": {
    "title": "Guest redemption identity",
    "explanation": "Changing a guest's contact email is not necessarily changing the sign-in identity. Reset redemption status with the intended email to preserve the guest object and allow redemption again.",
    "tip": "Contact email ≠ sign-in identity; reset redemption.",
    "url": "https://learn.microsoft.com/en-us/entra/external-id/reset-redemption-status"
  },
  "129": {
    "title": "Managed identity data access",
    "explanation": "Grant the workspace managed identity a blob data role at the needed storage scope. Management-plane Contributor is not the same as a blob read/write/delete permission.",
    "tip": "Managed identity + Storage Blob Data Contributor.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/assign-azure-role-data-access"
  },
  "130": {
    "title": "Owner versus access role",
    "explanation": "Owner includes resource management and role delegation at its scope. An access-management role is more precise if delegation is the only task.",
    "tip": "Owner does both; access admin delegates only.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/privileged"
  },
  "131": {
    "title": "Licensing group eligibility",
    "explanation": "Use eligible user-containing security or Microsoft 365 groups for group-based licenses, with licensing prerequisites satisfied. Device-only membership does not license a person.",
    "tip": "User licenses need eligible users, not devices.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/users/licensing-group-advanced"
  },
  "132": {
    "title": "Dynamic membership",
    "explanation": "Join user attribute predicates with -and when both department and country must match. Check actual populated attribute values and use the supported rule syntax.",
    "tip": "Both conditions → -and; either → -or.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership"
  },
  "133": {
    "title": "Default user permissions",
    "explanation": "Restrict application registration and directory browsing separately. Read the exact setting: restricting admin-center access is not the same as removing API permissions. Use least privilege for service principal creation.",
    "tip": "App registration ≠ directory read ≠ portal access.",
    "url": "https://learn.microsoft.com/en-us/entra/fundamentals/users-default-permissions"
  },
  "134": {
    "title": "Azure ABAC conditions",
    "explanation": "Role assignment conditions refine allowed data actions based on attributes. Evaluate the action, resource and condition expression for each operation; conditions do not create permissions by themselves.",
    "tip": "Role grants; condition narrows.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/conditions-overview"
  },
  "135": {
    "title": "Invite external users",
    "explanation": "A Graph B2B invitation is the appropriate flow for external users who redeem using their own identity. Do not treat ordinary user creation as the same process.",
    "tip": "External identity → invitation.",
    "url": "https://learn.microsoft.com/en-us/entra/external-id/b2b-quickstart-invite-powershell"
  },
  "136": {
    "title": "Subscription deployment",
    "explanation": "New-AzDeployment deploys a subscription-level template. Its Location parameter stores deployment metadata; individual resources can specify their own supported locations and scopes.",
    "tip": "Deployment location ≠ every resource location.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deploy-to-subscription"
  },
  "137": {
    "title": "Private endpoints and routing",
    "explanation": "Private endpoints connect to a specific service through a VNet private IP. A VPN gateway alone does not establish a storage private endpoint.",
    "tip": "Private Link = specific service private address.",
    "url": "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview"
  },
  "138": {
    "title": "Service endpoints",
    "explanation": "A VNet service endpoint extends subnet identity to an Azure service and uses an optimized Azure backbone route. The service retains its public endpoint address.",
    "tip": "Service endpoint = subnet identity, not private service IP.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoints-overview"
  },
  "139": {
    "title": "Endpoint comparison",
    "explanation": "Both service endpoints and private endpoints can keep eligible traffic on Microsoft's backbone. The private endpoint is appropriate when a private service IP and disabling public access are required.",
    "tip": "Backbone alone ≠ mandatory Private Link.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoints-overview"
  },
  "140": {
    "title": "Retired classic administrators",
    "explanation": "Classic Co-Administrator and Service Administrator roles retired on August 31, 2024. Learn Azure RBAC roles and subscription scope instead of creating a classic administrator.",
    "tip": "Classic Co-Admin → modern subscription RBAC.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/classic-administrators"
  },
  "141": {
    "title": "Deleting directory groups",
    "explanation": "A group with active license assignments may require removing licenses before deletion. User deletion and group deletion are separate operations; check the exhibit and directory permissions.",
    "tip": "Remove group licenses and dependencies before deleting group.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/users/licensing-group-advanced"
  },
  "142": {
    "title": "Private storage connectivity",
    "explanation": "For private-IP connectivity to Blob Storage use a blob private endpoint and correctly configured DNS. Disable public access if the requirement is to prevent public endpoint access.",
    "tip": "Private endpoint plus private DNS; disable public as needed.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-private-endpoints"
  },
  "143": {
    "title": "Role inheritance scenarios",
    "explanation": "Trace every assignment from management group to subscription, resource group and resource. A storage account management role does not grant VM resize or blob contents automatically.",
    "tip": "Scope tree first; action list second.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/overview"
  },
  "144": {
    "title": "Private endpoint design",
    "explanation": "Private Link provides private connectivity to a service without exposing it through a public IP for the client path. NSGs filter packets; they do not create the private service interface.",
    "tip": "NSG filters; Private Link connects.",
    "url": "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview"
  },
  "145": {
    "title": "Bulk import and dynamic groups",
    "explanation": "Populate department values during bulk user creation and use dynamic user membership rules. Assigned membership would require manual or separate automation.",
    "tip": "CSV attributes → dynamic rule → automatic membership.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership"
  },
  "146": {
    "title": "Storage access key rotation",
    "explanation": "Storage account access keys are different from encryption keys. Store access keys securely and use a rotation workflow such as Key Vault events plus an Azure Function; a key expiry reminder alone does not rotate them.",
    "tip": "Access keys = credentials; CMK = encryption; rotation needs automation.",
    "url": "https://learn.microsoft.com/en-us/azure/key-vault/secrets/tutorial-rotation-dual"
  },
  "147": {
    "title": "Self-service password reset",
    "explanation": "SSPR can be enabled for all users or a selected group of users, subject to licensing and supported identity scenarios. Authentication method registration is separate.",
    "tip": "SSPR scope = selected group or all.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/authentication/tutorial-enable-sspr"
  },
  "148": {
    "title": "Microsoft 365 group naming",
    "explanation": "A naming policy can add fixed text or supported user attribute prefixes and suffixes and enforce blocked words. Apply the appropriate policy to the intended group naming scenario.",
    "tip": "Prefix + group name + suffix.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/users/groups-naming-policy"
  },
  "149": {
    "title": "Directory deletion prerequisites",
    "explanation": "Evaluate licenses and other protected relationships before deleting groups. Deleting a user does not mean every linked group can be deleted without additional steps.",
    "tip": "Check dependencies before delete.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/users/licensing-group-advanced"
  },
  "150": {
    "title": "App Service Key Vault secrets",
    "explanation": "Enable a supported managed identity on the application, grant secret read permissions on the vault, and ensure network connectivity. Key Vault references avoid embedding a secret in app configuration.",
    "tip": "Identity → secret permission → network → reference.",
    "url": "https://learn.microsoft.com/en-us/azure/app-service/app-service-key-vault-references"
  },
  "151": {
    "title": "Guest domain restrictions",
    "explanation": "External collaboration settings can restrict B2B invitations to an allowlist of domains. Cross-tenant access settings are related but control different access behavior.",
    "tip": "Invitation domain allowlist = collaboration restrictions.",
    "url": "https://learn.microsoft.com/en-us/entra/external-id/external-collaboration-settings-configure"
  },
  "152": {
    "title": "Conditional blob access",
    "explanation": "Supported blob data roles can be assigned with Azure ABAC conditions to restrict access by attributes. Check which actions support conditions rather than assuming all built-in roles do.",
    "tip": "RBAC role + ABAC condition = narrower data access.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/conditions-overview"
  },
  "153": {
    "title": "Custom security attributes",
    "explanation": "Entra custom security attributes use dedicated attribute definition and assignment roles. Global Administrator does not automatically possess all custom security attribute permissions.",
    "tip": "Attribute administrator roles are separate.",
    "url": "https://learn.microsoft.com/en-us/entra/fundamentals/custom-security-attributes-overview"
  },
  "154": {
    "title": "Group licensing eligibility",
    "explanation": "Group-based licensing applies supported user license products to eligible groups, not universally to every identity type. Evaluate the Fabric product, tenant settings and group membership in the exhibit.",
    "tip": "Check product + user group eligibility, not just group name.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/users/licensing-group-advanced"
  },
  "155": {
    "title": "SAS expiration policy",
    "explanation": "A storage SAS expiration policy specifies a recommended maximum validity interval. Log or Block behavior depends on configuration and supported SAS type; setting an interval is not a general lifecycle rule.",
    "tip": "SAS lifetime → expiration policy; Log warns/records, Block enforces.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/sas-expiration-policy"
  },
  "156": {
    "title": "Import/Export support",
    "explanation": "Physical disk export supports eligible Azure Blob Storage data. Azure Files is supported for import but not export by this service; check storage account and protocol requirements.",
    "tip": "Import = blobs/files; export = blobs.",
    "url": "https://learn.microsoft.com/en-us/azure/import-export/storage-import-export-requirements"
  },
  "157": {
    "title": "Storage account kinds",
    "explanation": "Standard GPv2 is the usual multipurpose account. Premium FileStorage and BlockBlobStorage target specific workloads; supported redundancy and tiers vary by account type.",
    "tip": "Account kind determines service and tier support.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-account-overview"
  },
  "158": {
    "title": "Offline export",
    "explanation": "Azure Import/Export retrieves supported blob data by shipping disks; databases, tables, queues and Azure file shares are not direct export targets of this service.",
    "tip": "Physical export → blob containers.",
    "url": "https://learn.microsoft.com/en-us/azure/import-export/storage-import-export-service-faq"
  },
  "159": {
    "title": "Time-limited blob access",
    "explanation": "Managed identity plus a blob data role avoids application secrets for ongoing access. For time-limited access use an explicitly expiring supported authorization mechanism such as SAS; treat SAS as a bearer credential.",
    "tip": "Ongoing → identity; temporary → expiration.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-sas-overview"
  },
  "160": {
    "title": "Geo resilience and tiers",
    "explanation": "For eligible standard block blobs, GPv2 supports hot, cool and archive with compatible redundancy. Archive is not supported with all zone-redundant replication options.",
    "tip": "Region failure → geo redundancy; archive → verify compatibility.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview"
  },
  "161": {
    "title": "File Sync setup",
    "explanation": "Deploy a Storage Sync Service, create a sync group with a cloud file-share endpoint, install the agent, register the Windows Server and add its server endpoint.",
    "tip": "Agent → register → server endpoint (cloud endpoint already exists).",
    "url": "https://learn.microsoft.com/en-us/azure/storage/file-sync/file-sync-deployment-guide"
  },
  "162": {
    "title": "Azure Policy evaluation",
    "explanation": "Policy effects and target scope determine behavior for resource moves or updates. A deny rule can block applicable new writes, while existing noncompliance is not automatically resource deletion.",
    "tip": "Evaluate effect + scope + operation.",
    "url": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-deny"
  },
  "163": {
    "title": "Physical disk import sequence",
    "explanation": "For supported Azure Import/Export workflows prepare disks with the tool and required metadata, create the import job, ship the encrypted drives and record tracking information.",
    "tip": "Prepare → create job → ship → track.",
    "url": "https://learn.microsoft.com/en-us/azure/import-export/storage-import-export-data-to-blobs"
  },
  "164": {
    "title": "Sync group topology",
    "explanation": "An Azure File Sync group has exactly one cloud endpoint and one or more server endpoints. Server registration is not itself a synced folder; overlapping endpoints are restricted.",
    "tip": "One cloud share; many registered-server folders.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/file-sync/file-sync-planning"
  },
  "165": {
    "title": "Azure Files UNC path",
    "explanation": "SMB paths use the storage account's file endpoint and the share name, e.g. \\\\account.file.core.windows.net\\share. Blob endpoints are not SMB share paths.",
    "tip": "account.file.core.windows.net + share name.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/files/storage-how-to-use-files-windows"
  },
  "166": {
    "title": "Create container with AzCopy",
    "explanation": "azcopy make creates supported destination containers or shares. Authorize the command and use the correct service URL before transferring files.",
    "tip": "make creates; copy transfers.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-ref-azcopy-make"
  },
  "167": {
    "title": "Cloud change detection",
    "explanation": "Changes made directly in the Azure file share can wait for scheduled cloud enumeration, normally once every 24 hours, plus sync processing time. Server-side changes are detected differently.",
    "tip": "Cloud edits = scan delay; server edits = agent detection.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/file-sync/file-sync-planning"
  },
  "168": {
    "title": "Storage network rules",
    "explanation": "Evaluate public access, default action, allowed subnet/service endpoints and private endpoints. An access key or SAS does not by itself override network restrictions.",
    "tip": "Network reachability AND authorization.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-network-security"
  },
  "169": {
    "title": "File Sync conflicts",
    "explanation": "When files with the same path have conflicting changes, File Sync conflict resolution may preserve a renamed conflict copy. Do not assume the last registered endpoint blindly overwrites everything.",
    "tip": "Conflict → preserve copies; inspect actual state.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/file-sync/file-sync-planning"
  },
  "170": {
    "title": "Redundancy conversion",
    "explanation": "Changing to ZRS depends on account type, source redundancy, region and migration support. Use supported conversion or migration rather than assuming all accounts can be converted.",
    "tip": "ZRS conversion → check kind, region, redundancy.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/redundancy-migration"
  },
  "171": {
    "title": "Storage firewall and VM disks",
    "explanation": "Storage network rules apply to supported storage data requests, not all Azure-managed VM disk I/O. Uploading a VHD through a storage endpoint still needs authorized network access.",
    "tip": "VHD upload = storage access; managed disk I/O = compute path.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-network-security"
  },
  "172": {
    "title": "Register and sync",
    "explanation": "With service and cloud endpoint ready, install the Azure File Sync agent on the server, register it, then configure its local folder as a server endpoint.",
    "tip": "Install → register → add endpoint.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/file-sync/file-sync-deployment-guide"
  },
  "173": {
    "title": "Zonal storage resilience",
    "explanation": "ZRS synchronously replicates data across availability zones in a supported region. Geo-replication between regions is asynchronous.",
    "tip": "Z = zones + synchronous; G = geo + asynchronous secondary.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy"
  },
  "174": {
    "title": "Import disk metadata",
    "explanation": "Use the appropriate version of the WAImportExport tool and its required dataset/drive metadata for the intended Blob or Files import workflow.",
    "tip": "Dataset tells what; drive metadata tells where/how.",
    "url": "https://learn.microsoft.com/en-us/azure/import-export/storage-import-export-data-to-files"
  },
  "175": {
    "title": "Vault deletion",
    "explanation": "Stop backup protection and address retained data, soft-deleted items, immutability and other dependencies before deleting a Recovery Services vault. Never delete needed recovery points just to satisfy a cleanup step.",
    "tip": "Stop protection → resolve retention/dependencies → delete vault.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-delete-vault"
  },
  "176": {
    "title": "Backup vault selection",
    "explanation": "Recovery Services vaults and Backup vaults support different workload types. For Azure VM or Files backup, evaluate regional and subscription requirements and the current support matrix.",
    "tip": "Workload type + region + subscription determine vault.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-support-matrix"
  },
  "177": {
    "title": "Import into Azure Files",
    "explanation": "Azure Import/Export supports importing data into eligible Azure Files shares and blob storage. The Storage Sync Service itself is orchestration, not a data destination.",
    "tip": "Import target is a share or container, not Sync Service.",
    "url": "https://learn.microsoft.com/en-us/azure/import-export/storage-import-export-service"
  },
  "178": {
    "title": "LRS replicas",
    "explanation": "LRS keeps three synchronous copies within one physical location in the primary region. ZRS distributes copies across zones instead; neither alone protects against region-wide loss.",
    "tip": "LRS = 3 local copies.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy"
  },
  "179": {
    "title": "AzCopy scope",
    "explanation": "AzCopy is a data transfer tool for supported Blob and Azure Files operations. It is not a general Azure Table or Queue data migration command.",
    "tip": "AzCopy → blobs and files.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-v10"
  },
  "180": {
    "title": "AzCopy Files OAuth",
    "explanation": "Modern AzCopy supports Entra ID authorization for eligible Azure Files REST operations with appropriate permissions, in addition to SAS. Distinguish REST authorization from SMB login.",
    "tip": "REST OAuth ≠ SMB authentication; both have separate rules.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/files/authorize-oauth-rest"
  },
  "181": {
    "title": "ACI persistent files",
    "explanation": "Azure Container Instances can mount supported Azure Files shares for persistent storage. Container filesystem data may disappear when the container is replaced; check OS and mount prerequisites.",
    "tip": "Container is disposable; mounted storage persists.",
    "url": "https://learn.microsoft.com/en-us/azure/container-instances/container-instances-volume-azure-files"
  },
  "182": {
    "title": "Planned maintenance",
    "explanation": "Use distinct update domains in an availability set to reduce simultaneous planned-maintenance reboots. Fault domains address shared physical infrastructure failures.",
    "tip": "UD = maintenance; FD = hardware failure.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/availability-set-overview"
  },
  "183": {
    "title": "Offline transfer destinations",
    "explanation": "Shipping disks with Azure Import/Export can populate supported blob containers or file shares, not directly a database or sync service.",
    "tip": "Ship data into Storage, then process it elsewhere.",
    "url": "https://learn.microsoft.com/en-us/azure/import-export/storage-import-export-service"
  },
  "184": {
    "title": "File Sync cloud preparation",
    "explanation": "Prepare the Azure file share and Storage Sync Service, then create a sync group with its cloud endpoint. Agent installation happens on the Windows Server, not in the subscription.",
    "tip": "Cloud: service + sync group/share; server: agent + register.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/file-sync/file-sync-deployment-guide"
  },
  "185": {
    "title": "Registered server vs endpoint",
    "explanation": "A registered server can host a supported server endpoint, but each folder needs endpoint configuration. A sync group cannot have two different cloud endpoints.",
    "tip": "Register server ≠ sync every folder.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/file-sync/file-sync-planning"
  },
  "186": {
    "title": "Backup reporting destinations",
    "explanation": "Azure Monitor diagnostic settings route supported resource logs to storage or Log Analytics. A regional resource generally needs a same-region storage destination; workspace placement follows separate rules.",
    "tip": "Storage archive = regional constraint; workspace = analytics destination.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/essentials/diagnostic-settings"
  },
  "187": {
    "title": "Premium shares and access tiers",
    "explanation": "Premium SMB/NFS file shares use supported SSD account offerings. Blob hot/cool/cold/archive tiers concern eligible block blobs; file-share pricing tiers are separate.",
    "tip": "Blob tiers ≠ Azure Files tiers.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-account-overview"
  },
  "188": {
    "title": "SAS restrictions",
    "explanation": "A SAS can limit permitted operations, time and source IP. SAS REST authorization is not the same as mapping an SMB drive; use supported SMB credentials.",
    "tip": "SAS = scope + permissions + expiry + optional IP.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-sas-overview"
  },
  "189": {
    "title": "Changing backup vault",
    "explanation": "To reprotect an Azure VM in another vault, first stop the existing protection and follow the supported migration/reprotection and retained-data requirements. Avoid losing required recovery points.",
    "tip": "One active backup relationship; preserve needed history.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-arm-vms-prepare"
  },
  "190": {
    "title": "GPv1 upgrade",
    "explanation": "Upgrade legacy GPv1 to a supported GPv2 account before using newer capabilities where needed. Redundancy changes are separate operations and depend on regional support.",
    "tip": "Account kind upgrade first; redundancy migration second.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-account-upgrade"
  },
  "191": {
    "title": "Blob lifecycle eligibility",
    "explanation": "Lifecycle rules target supported block and append blobs in eligible account types. Premium block blob accounts have restrictions on tiering; check action support separately from policy support.",
    "tip": "Account kind + blob type + lifecycle action.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-overview"
  },
  "192": {
    "title": "SMB ports",
    "explanation": "Azure Files SMB connectivity uses TCP 445. If an ISP blocks it, use a suitable VPN or other supported networking design. HTTPS REST uses TCP 443.",
    "tip": "SMB = 445; HTTPS = 443; RDP = 3389.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/files/storage-how-to-use-files-windows"
  },
  "193": {
    "title": "Import vs export",
    "explanation": "Azure Files is an eligible physical import destination, while physical export currently supports blobs. The direction changes supported choices.",
    "tip": "Import can go to Files; export cannot come from Files.",
    "url": "https://learn.microsoft.com/en-us/azure/import-export/storage-import-export-service-faq"
  },
  "194": {
    "title": "ARM storage configuration",
    "explanation": "Inspect public network access, networkAcls defaultAction, account kind, redundancy and supported blob tiers. An empty IP rule list does not itself determine access if other settings apply.",
    "tip": "Read the actual ARM properties, not resource names.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-network-security"
  },
  "195": {
    "title": "AzCopy platforms",
    "explanation": "AzCopy v10 provides binaries for supported Windows, Linux and macOS platforms. Authenticate and use an appropriate version for the OS and operation.",
    "tip": "AzCopy is cross-platform CLI.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-v10"
  },
  "196": {
    "title": "Immutable blobs",
    "explanation": "Use a time-based immutability policy for WORM retention when blob content must not be modified or deleted for a year. A stored SAS access policy controls delegated access, not immutable retention.",
    "tip": "WORM = Write Once, Read Many; SAS = access delegation.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/immutable-storage-overview"
  },
  "197": {
    "title": "Lifecycle timing and archive",
    "explanation": "Evaluate each rule's prefix filters, age condition and execution timing. Cool/cold blobs remain online; archive blobs require rehydration before normal reads.",
    "tip": "Cool/cold = online; archive = rehydrate first.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview"
  },
  "198": {
    "title": "Blob access in portal",
    "explanation": "With Entra authentication, grant the appropriate blob data role plus sufficient ARM read permission for portal navigation. Upload needs write rights; Reader alone cannot upload.",
    "tip": "Portal = ARM Reader + blob data write role.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/assign-azure-role-data-access"
  },
  "199": {
    "title": "Object replication prerequisites",
    "explanation": "Object replication uses eligible block blobs and source/destination containers. Enable blob versioning on both accounts and change feed on the source; verify account compatibility.",
    "tip": "Both versioning; source change feed; replication policy.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/object-replication-overview"
  },
  "200": {
    "title": "AzCopy recursive copy",
    "explanation": "Use azcopy copy with --recursive for a local directory transfer and appropriate destination authorization. Public read access does not grant anonymous write access.",
    "tip": "copy = transfer; sync = compare/reconcile; recursive = descendants.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-blobs"
  }
});
