/* Original technical concept notes. Not an independently verified answer key. */
window.az104ConceptNotes = {
  "1": {
    "title": "Resource tags",
    "explanation": "Tags classify Azure resources without moving them. A department tag supports inventory and cost reporting; tags do not grant access.",
    "tip": "Tag = label, RBAC = permission.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-resources"
  },
  "2": {
    "title": "Conditional Access",
    "explanation": "Per-user MFA settings alone cannot combine a directory-role target, location condition and device requirement. Conditional Access evaluates these signals together.",
    "tip": "Who + where + what device → Conditional Access.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview"
  },
  "3": {
    "title": "Session controls",
    "explanation": "Session controls govern an established session, for example sign-in frequency. They are not the primary control for requiring MFA or a trusted device at sign-in.",
    "tip": "Grant = entry; session = after entry.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-session"
  },
  "4": {
    "title": "Grant controls",
    "explanation": "Grant controls enforce MFA or a supported device condition, and can require all selected controls. A hybrid joined device is not the same as any Entra-joined device; check the precise requirement.",
    "tip": "Grant controls = gatekeeper.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-grant"
  },
  "5": {
    "title": "Cloud-init",
    "explanation": "Linux provisioning can use cloud-init custom data to install packages or trusted certificates at deployment. Azure CLI supports --custom-data; other deployment methods also support custom data.",
    "tip": "Linux first boot → cloud-init.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/linux/using-cloud-init"
  },
  "6": {
    "title": "Legacy MFA billing",
    "explanation": "Per Authentication and Per Enabled User belonged to older MFA providers. Learn modern Entra MFA with Conditional Access or security defaults rather than memorizing legacy billing.",
    "tip": "Old billing model ≠ modern MFA policy.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mfa-howitworks"
  },
  "7": {
    "title": "Legacy MFA administration",
    "explanation": "An old provider's billing model was not a setting freely changed by switching from the portal to CLI. Modern MFA is driven by identities, licenses and policies.",
    "tip": "CLI changes the interface, not service capabilities.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mfa-howitworks"
  },
  "8": {
    "title": "Retired MFA providers",
    "explanation": "Do not plan new legacy MFA provider deployments. Entra MFA is the current identity service; use supported cloud authentication methods.",
    "tip": "Modern MFA: identity policy, not legacy provider.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mfa-howitworks"
  },
  "9": {
    "title": "Entra Connect sync",
    "explanation": "Initial sync performs full processing; Delta processes changes and is normally preferred for ordinary newly created users. Neither guarantees instantaneous completion.",
    "tip": "Initial = full; Delta = difference.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-sync-feature-scheduler"
  },
  "10": {
    "title": "AD replication vs cloud sync",
    "explanation": "AD Sites and Services handles replication between domain controllers. Entra Connect Sync transfers eligible directory objects into Entra ID.",
    "tip": "DC ↔ DC = AD replication; AD → cloud = Connect.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-sync-feature-scheduler"
  },
  "11": {
    "title": "Netlogon vs sync",
    "explanation": "Restarting Netlogon does not initiate a cloud directory synchronization cycle. The Entra Connect scheduler is the relevant component.",
    "tip": "Netlogon = domain authentication; Connect = cloud sync.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-sync-feature-scheduler"
  },
  "12": {
    "title": "Storage redundancy",
    "explanation": "Geo-replication creates a secondary regional copy. Read-access geo redundancy allows supported reads from the secondary endpoint before failover.",
    "tip": "RA = Read Access; G = Geography; Z = Zones.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy"
  },
  "13": {
    "title": "Deployment history",
    "explanation": "The VM resource describes the deployed VM. To recover the actual resource-group deployment template, use the deployment history instead of a generated resource export.",
    "tip": "Actual original deployment → Deployments.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deployment-history"
  },
  "14": {
    "title": "ARM deployments",
    "explanation": "Resource group deployments record template, parameters and operations for that deployment, subject to history retention and permissions.",
    "tip": "RG → Deployments → template.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deployment-history"
  },
  "15": {
    "title": "Storage vs ARM history",
    "explanation": "A blob container is a data-plane resource, not the location of ARM deployment history. Use the correct deployment scope.",
    "tip": "Container = data; deployment history = infrastructure.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deployment-history"
  },
  "16": {
    "title": "VM resize allocation",
    "explanation": "When a target VM size requires a different hardware cluster for an availability set, all VMs in that set may need deallocation. Guest OS shutdown alone is not deallocation.",
    "tip": "New cluster → release allocation first.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/resize-vm"
  },
  "17": {
    "title": "Data disk migration",
    "explanation": "A data disk can normally be detached and attached while VMs run. Stop applications using it, unmount/offline it safely, and check disk compatibility.",
    "tip": "Unmount → detach → attach → mount.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/linux/detach-disk"
  },
  "18": {
    "title": "Fault domains",
    "explanation": "Fault domains isolate shared infrastructure such as power and network hardware. Supported counts vary by region; greater distribution reduces correlated hardware failure.",
    "tip": "FD = Failure of hardware.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/availability-set-overview"
  },
  "19": {
    "title": "Update domains",
    "explanation": "Update domains group machines for planned maintenance. Availability sets support up to 20 update domains; maintenance can still affect application behavior.",
    "tip": "UD = Upgrade downtime grouping.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/availability-set-overview"
  },
  "20": {
    "title": "Key Vault deployment secrets",
    "explanation": "Use a Key Vault secret reference in a secure deployment parameter. The vault must allow template deployment and the deploying identity needs appropriate deployment permissions.",
    "tip": "Secret stays in vault; template holds reference.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/key-vault-parameter"
  },
  "21": {
    "title": "Windows provisioning",
    "explanation": "SetupComplete.cmd belongs to Windows Setup. For Azure VM post-deployment configuration, Custom Script Extension or an image-based provisioning mechanism may be appropriate. Match the lifecycle stage.",
    "tip": "Setup = OS installation; extension = Azure post-deploy.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/extensions/custom-script-windows"
  },
  "22": {
    "title": "VHD upload",
    "explanation": "Uploading a generalized VHD and creating a reusable image are separate operations. Azure Compute Gallery supports reusable versioned images.",
    "tip": "VHD = disk file; image = reusable VM blueprint.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/shared-image-galleries"
  },
  "23": {
    "title": "Hyper-V disaster recovery",
    "explanation": "Site Recovery uses a Recovery Services vault, host/site registration and replication policy. Validate the supported Hyper-V scenario and storage prerequisites.",
    "tip": "Vault = orchestrator; site = hosts; policy = replication rules.",
    "url": "https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-overview"
  },
  "24": {
    "title": "VPN gateway transit",
    "explanation": "Gateway transit must be configured on the correct side of the peering. Windows P2S clients may require a new configuration after topology changes.",
    "tip": "Hub allows transit; spoke uses remote gateway.",
    "url": "https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-point-to-site-routing"
  },
  "25": {
    "title": "Remote gateway",
    "explanation": "A spoke uses the hub's remote gateway when configured for gateway transit. Allowing transit on the wrong side does not update Windows client routes.",
    "tip": "Allow on hub, use on spoke.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview"
  },
  "26": {
    "title": "P2S route refresh",
    "explanation": "After relevant VNet topology changes, Windows P2S clients can require a fresh downloaded VPN configuration package to learn routes.",
    "tip": "Changed topology → refresh client routes.",
    "url": "https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-point-to-site-routing"
  },
  "27": {
    "title": "VPN types",
    "explanation": "Point-to-site connects individual devices; site-to-site connects networks; VNet-to-VNet connects Azure VNets.",
    "tip": "P = Person; S = Site.",
    "url": "https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpngateways"
  },
  "28": {
    "title": "SQL listener health probe",
    "explanation": "A load-balancer health probe for a SQL availability group listener normally uses TCP and a dedicated configured probe port, distinct from the application listener port.",
    "tip": "Probe port checks health; listener port carries SQL.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-sql/virtual-machines/windows/availability-group-load-balancer-portal-configure"
  },
  "29": {
    "title": "Session persistence",
    "explanation": "Client IP affinity affects distribution of client connections; it does not identify the active SQL availability group replica.",
    "tip": "Affinity = stickiness, not failover.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/distribution-mode-concepts"
  },
  "30": {
    "title": "Floating IP",
    "explanation": "Floating IP changes destination address mapping for supported load-balancing configurations. SQL availability group listener designs use it with other required configuration.",
    "tip": "Floating IP = preserve frontend destination, not outbound SNAT.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-floating-ip"
  },
  "31": {
    "title": "Static private IP",
    "explanation": "For modern ARM VMs set static private IP allocation on the NIC IP configuration. Keep guest OS networking consistent with Azure configuration. Classic Azure cmdlets are obsolete.",
    "tip": "Static IP belongs on NIC configuration.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/virtual-network-network-interface-addresses"
  },
  "32": {
    "title": "Network interfaces",
    "explanation": "A NIC IP configuration can have both a private IP and an associated public IP. Two addresses do not inherently require two NICs.",
    "tip": "One NIC can have private + public IP association.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-network-interface"
  },
  "33": {
    "title": "Shared NSG",
    "explanation": "One subnet-level NSG can apply uniform inbound/outbound rules to multiple VMs. NSGs can also be attached to NICs.",
    "tip": "Same rules for subnet → one subnet NSG.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
  },
  "34": {
    "title": "File recovery",
    "explanation": "Azure VM Backup file recovery can mount a recovery point on a supported compatible machine. Use a clean recovery environment for ransomware.",
    "tip": "Recover files → mount recovery point safely.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-restore-files-from-vm"
  },
  "35": {
    "title": "VM recovery",
    "explanation": "Restore from a known-clean recovery point to an isolated VM when recovering from ransomware. VM restore and file restore are different operations.",
    "tip": "Ransomware → clean recovery point + isolated restore.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-arm-restore-vms"
  },
  "36": {
    "title": "Metrics",
    "explanation": "Azure Monitor collects and analyzes metrics and logs. Activity Log concerns control-plane events; Advisor makes recommendations.",
    "tip": "Monitor = measurements; Activity Log = operations; Advisor = recommendations.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview"
  },
  "37": {
    "title": "Backup support",
    "explanation": "Check the Azure VM Backup support matrix for OS, disk and VM state. Stopped VMs can be backed up, but recovery-point consistency depends on the scenario.",
    "tip": "Supported OS + disk + state → backup eligibility.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-support-matrix-iaas"
  },
  "38": {
    "title": "B2B guests",
    "explanation": "Creating an ordinary internal directory account is different from inviting an external collaborator. Microsoft Graph invitations are the modern automation approach.",
    "tip": "Members = create; external guests = invite.",
    "url": "https://learn.microsoft.com/en-us/entra/external-id/b2b-quickstart-add-guest-users-portal"
  },
  "39": {
    "title": "Bulk operations",
    "explanation": "Bulk create and bulk invite use different templates and serve different purposes. Use the guest invitation workflow for B2B users.",
    "tip": "Bulk create ≠ bulk invite.",
    "url": "https://learn.microsoft.com/en-us/entra/external-id/tutorial-bulk-invite"
  },
  "40": {
    "title": "Graph migration",
    "explanation": "Legacy AzureAD PowerShell commands have been superseded by Microsoft Graph PowerShell. For B2B invitations learn New-MgInvitation and required permissions.",
    "tip": "AzureAD module → Microsoft Graph.",
    "url": "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.identity.signins/new-mginvitation"
  },
  "41": {
    "title": "Vault scope",
    "explanation": "Azure VM backup vault placement depends on subscription and region rules. Compare each VM's location and the backup vault's location before selecting a vault.",
    "tip": "Match VM region + subscription to vault.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-support-matrix-iaas"
  },
  "42": {
    "title": "Load balancer RBAC",
    "explanation": "Network Contributor can manage network resources. Choose the narrowest assignment scope that also includes any required dependent-resource operations.",
    "tip": "Role = what; scope = where; dependencies may need more scope.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/networking"
  },
  "43": {
    "title": "AKS authentication",
    "explanation": "Modern AKS uses managed Microsoft Entra integration for authentication and Kubernetes RBAC or Azure RBAC for authorization. Do not memorize older manual OAuth configuration procedures.",
    "tip": "Entra authenticates; RBAC authorizes.",
    "url": "https://learn.microsoft.com/en-us/azure/aks/managed-azure-ad"
  },
  "44": {
    "title": "Group expiration",
    "explanation": "Microsoft 365 groups support expiration policies; active groups can renew. Security groups are not covered by this same expiration policy.",
    "tip": "M365 groups expire; activity can renew.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/users/groups-lifecycle"
  },
  "45": {
    "title": "Access reviews",
    "explanation": "Read the configured reviewer, target population and membership scope before deciding who is reviewed. Guest-only reviews are not all-user reviews.",
    "tip": "Reviewer + scope + population.",
    "url": "https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview"
  },
  "46": {
    "title": "Policy inheritance",
    "explanation": "A child policy cannot override a parent's applicable deny rule merely by allowing something. Each subscription belongs to one parent management group at a time.",
    "tip": "Inherited deny still denies; one parent per subscription.",
    "url": "https://learn.microsoft.com/en-us/azure/governance/management-groups/overview"
  },
  "47": {
    "title": "Policy exclusions",
    "explanation": "A policy's excluded scopes are not evaluated by that assignment. Other applicable policy assignments and RBAC still matter.",
    "tip": "Exclusion removes one policy evaluation, not every restriction.",
    "url": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/assignment-structure"
  },
  "48": {
    "title": "Tag inheritance",
    "explanation": "Resource group tags do not automatically become resource tags. Policy can append or modify tags on applicable requests; existing resources may need remediation.",
    "tip": "RG tags don't flow automatically.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-policies"
  },
  "49": {
    "title": "Resource moves",
    "explanation": "Check the resource-move support matrix, dependencies, tenant restrictions and vault-specific limitations. Moving a resource group does not automatically relocate the physical region.",
    "tip": "Move scope ≠ change region; validate dependencies.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/move-support-resources"
  },
  "50": {
    "title": "Marketplace terms",
    "explanation": "Some Marketplace plans require subscription-specific acceptance of legal terms before programmatic deployment.",
    "tip": "Marketplace deployment failure mentioning terms → accept plan terms.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/linux/cli-ps-findimage"
  },
  "51": {
    "title": "Directory roles",
    "explanation": "User Administrator is an Entra directory role, not a license or Azure resource role. Assign directory roles in Entra with proper admin permissions.",
    "tip": "Entra roles manage identities; Azure RBAC manages resources.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/manage-roles-portal"
  },
  "52": {
    "title": "License assignment",
    "explanation": "Buying P2 licenses increases available seats. Users must be appropriately licensed to use licensed features. Modern license administration can use Microsoft 365 admin center or Graph.",
    "tip": "Purchase seats ≠ assign seats.",
    "url": "https://learn.microsoft.com/en-us/entra/fundamentals/licensing"
  },
  "53": {
    "title": "ITSM integration",
    "explanation": "The old ITSM Connector is retired. For modern alert integrations evaluate supported Azure Monitor action groups, secure webhooks or Logic Apps.",
    "tip": "Alert rule detects; action group sends.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/action-groups"
  },
  "54": {
    "title": "Entra joined device admin",
    "explanation": "The Microsoft Entra Joined Device Local Administrator role is distinct from ordinary User Administrator. Local administration on a device is not the same as subscription administration.",
    "tip": "Device local admin ≠ cloud resource admin.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/devices/assign-local-admin"
  },
  "55": {
    "title": "Device group membership",
    "explanation": "Assigned groups allow authorized manual membership changes. Dynamic device groups evaluate device rules and do not accept arbitrary manual additions.",
    "tip": "Assigned = manually add; dynamic = rule decides.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership"
  },
  "56": {
    "title": "Vault deletion prerequisites",
    "explanation": "Protected items and retained backup data can block vault deletion. Stop protection, handle data retention and other dependencies in accordance with the recovery policy before deleting.",
    "tip": "Remove protection dependencies before vault deletion.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-delete-vault"
  },
  "57": {
    "title": "Role assignment permissions",
    "explanation": "Network Contributor manages networks but cannot generally assign Azure RBAC roles. User Access Administrator or RBAC Administrator handles access delegation within scope.",
    "tip": "Contributor builds; access admin delegates.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles"
  },
  "58": {
    "title": "Domain verification",
    "explanation": "Verify custom Entra domain ownership using the TXT or MX record supplied by the verification workflow. PTR is reverse DNS.",
    "tip": "Ownership proof = TXT/MX; reverse lookup = PTR.",
    "url": "https://learn.microsoft.com/en-us/entra/fundamentals/add-custom-domain"
  },
  "59": {
    "title": "DevTest Labs role",
    "explanation": "DevTest Labs User is scoped to supported lab operations, not general Logic Apps creation.",
    "tip": "Lab user ≠ workflow creator.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles"
  },
  "60": {
    "title": "Logic App Operator",
    "explanation": "Operator is intended for operating existing Logic Apps, whereas Logic App Contributor can manage and create applicable workflows. Check the workflow hosting type.",
    "tip": "Operator runs; Contributor creates.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/integration"
  },
  "61": {
    "title": "Contributor scope",
    "explanation": "Contributor at a resource group allows broad resource management there, without normal role-assignment permission. A narrower service-specific role is preferable where sufficient.",
    "tip": "Scope down first, then choose least privilege.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles"
  },
  "62": {
    "title": "Cost reporting by tag",
    "explanation": "Use consistent department tags, then group/filter applicable usage in Cost Management. Tags may not apply retroactively; resource group tags need inheritance configuration where supported.",
    "tip": "Tag → usage data → grouped costs.",
    "url": "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/group-filter"
  },
  "63": {
    "title": "KQL search",
    "explanation": "KQL search can find a term in a table; where on the exact column gives a more precise event-type filter. SQL and PowerShell syntax are not KQL.",
    "tip": "Table | where Column == value.",
    "url": "https://learn.microsoft.com/en-us/azure/data-explorer/kusto/query/search-operator"
  },
  "64": {
    "title": "ARM template and zones",
    "explanation": "Read location, zones, NIC references and dependencies in the actual template. A resource's zone is not its region; zonal compatibility depends on the resource type.",
    "tip": "Region = geography; zone = isolated location inside region.",
    "url": "https://learn.microsoft.com/en-us/azure/reliability/availability-zones-overview"
  },
  "65": {
    "title": "Resource group move",
    "explanation": "Moving an app between resource groups does not change its App Service plan region. Policies at the destination scope apply according to their assignment and effect.",
    "tip": "RG move changes scope, not physical region.",
    "url": "https://learn.microsoft.com/en-us/azure/app-service/app-service-plan-manage"
  },
  "66": {
    "title": "Custom role definition",
    "explanation": "AssignableScopes defines where a role may be assigned, not where an actual assignment grants access. NotActions subtracts from that role's Actions, not from every role a user has.",
    "tip": "Definition ≠ assignment; NotActions ≠ deny.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/role-definitions"
  },
  "67": {
    "title": "Private load balancing",
    "explanation": "An internal load balancer distributes TCP/UDP traffic privately; Application Gateway handles HTTP(S) and may use a private frontend. Protocol determines the fit.",
    "tip": "L4 = Load Balancer; L7 = Application Gateway.",
    "url": "https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/load-balancing-overview"
  },
  "68": {
    "title": "Cost optimization",
    "explanation": "Azure Advisor can recommend rightsizing or shutting down underutilized resources. Monitor supplies telemetry for evaluating recommendations.",
    "tip": "Advisor recommends; Monitor measures.",
    "url": "https://learn.microsoft.com/en-us/azure/advisor/advisor-cost-recommendations"
  },
  "69": {
    "title": "MFA policy design",
    "explanation": "Conditional Access targets identities and resources, then applies grant controls. For admin portal MFA, use supported target resources and exclude emergency access accounts appropriately.",
    "tip": "Who → target resource → grant requirement.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-grant"
  },
  "70": {
    "title": "External collaboration settings",
    "explanation": "Guest invitation policies and domain restrictions determine who can invite external users. A directory role alone may not bypass collaboration restrictions.",
    "tip": "Guest invite requires role + invitation policy.",
    "url": "https://learn.microsoft.com/en-us/entra/external-id/external-collaboration-settings-configure"
  },
  "71": {
    "title": "Root management group access",
    "explanation": "An Entra Global Administrator does not automatically have Azure resource permissions. An authorized administrator can temporarily elevate access at root, delegate the proper role, then remove elevation.",
    "tip": "Global Admin ≠ Azure Owner; elevation bridges them.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/elevate-access-global-admin"
  },
  "72": {
    "title": "Dynamic membership rules",
    "explanation": "Evaluate each group's rule independently against actual user attributes. One user can qualify for multiple dynamic groups.",
    "tip": "Evaluate each rule; memberships can overlap.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership"
  },
  "73": {
    "title": "Hybrid source of authority",
    "explanation": "For traditionally synchronized users, many identity attributes originate in on-premises AD while usage location is a cloud licensing property. Cloud-managed exceptions can exist.",
    "tip": "Synced attributes → source of authority; license location → cloud.",
    "url": "https://learn.microsoft.com/en-us/entra/fundamentals/how-to-create-delete-users"
  },
  "74": {
    "title": "Traffic Analytics permissions",
    "explanation": "Traffic Analytics depends on Network Watcher, flow-log and workspace permissions. Validate required permissions across scopes instead of relying on an old list of role names.",
    "tip": "Check flow log + storage + workspace permissions.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/rbac-permissions"
  },
  "75": {
    "title": "Owner permissions",
    "explanation": "Owner grants broad resource-management and role-assignment permissions at its scope. Traffic Analytics may involve additional resources outside that scope.",
    "tip": "Owner is broad, not automatically cross-scope.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/rbac-permissions"
  },
  "76": {
    "title": "Reader permissions",
    "explanation": "Reader permits viewing management-plane configuration, not creating flow logs or enabling analytics. For new deployments prefer VNet flow logs.",
    "tip": "Reader reads; enabling needs write.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/vnet-flow-logs-overview"
  },
  "77": {
    "title": "VM and VNet management",
    "explanation": "Virtual Machine Contributor focuses on VM operations; Network Contributor focuses on networking. Contributor covers both but is broad. Choose the smallest sufficient roles and scopes.",
    "tip": "VM + network operations need both permission sets.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles"
  },
  "78": {
    "title": "Directory vs Azure roles",
    "explanation": "Entra roles and Azure RBAC are separate. Global Administrator elevation is explicit and does not automatically make all global admins Azure Owners.",
    "tip": "Directory admin ≠ subscription admin.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/elevate-access-global-admin"
  },
  "79": {
    "title": "Managed identity",
    "explanation": "Enable the VM's managed identity before assigning it a resource role. The workload can then obtain tokens without storing an application secret.",
    "tip": "Identity first → RBAC → token.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview"
  },
  "80": {
    "title": "Resource group deletion",
    "explanation": "A delete lock or vault protection dependency can block group deletion. Remove applicable locks and safely resolve backup retention and protection dependencies first.",
    "tip": "Locks + protected backup items = deletion blockers.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources"
  },
  "81": {
    "title": "Subdomain delegation",
    "explanation": "An NS record set in the parent DNS zone delegates a child zone to authoritative name servers. A records map names to addresses.",
    "tip": "NS = delegate nameservers; A = IPv4.",
    "url": "https://learn.microsoft.com/en-us/azure/dns/delegate-subdomain"
  },
  "82": {
    "title": "Custom domain sequence",
    "explanation": "Add the custom domain to Entra, publish the requested verification record in public DNS, and verify ownership before using the suffix.",
    "tip": "Add → DNS proof → verify.",
    "url": "https://learn.microsoft.com/en-us/entra/fundamentals/add-custom-domain"
  },
  "83": {
    "title": "KQL operators",
    "explanation": "Search finds matching text, while where filters values using conditions. For exact error events use the table's actual EventType schema and value.",
    "tip": "Search broadly; where filters precisely.",
    "url": "https://learn.microsoft.com/en-us/azure/data-explorer/kusto/query/where-operator"
  },
  "84": {
    "title": "Public Azure DNS",
    "explanation": "Creating a public DNS zone is not enough for internet delegation. Update the registrar's nameserver delegation to the Azure authoritative nameservers.",
    "tip": "Registrar NS → Azure DNS zone.",
    "url": "https://learn.microsoft.com/en-us/azure/dns/dns-delegate-domain-azure-dns"
  },
  "85": {
    "title": "Azure Files identity",
    "explanation": "Azure Files SMB authorization may involve an identity source, share-level RBAC and directory/file ACLs. Supported identities differ between AD DS, Entra Domain Services and Entra Kerberos.",
    "tip": "Authenticate → share RBAC → file ACL.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-active-directory-overview"
  },
  "86": {
    "title": "Network role boundaries",
    "explanation": "Network Contributor can manage networks. Creating role assignments requires authorization permissions; security roles have specific security-management rights. Read the scope and role definitions.",
    "tip": "Look up exact action and role scope.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles"
  },
  "87": {
    "title": "Locks and tags",
    "explanation": "Locks can protect subscriptions, resource groups and resources. Tags are supported at these scopes subject to resource type support; tags do not automatically inherit.",
    "tip": "Lock protects; tag labels.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources"
  },
  "88": {
    "title": "Bulk deletion identifiers",
    "explanation": "Use the current CSV template for bulk deleting users. A unique user principal name or object ID identifies the user; display names can be duplicated.",
    "tip": "Bulk delete → unique identifier, not display name.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/users/users-bulk-delete"
  },
  "89": {
    "title": "Append vs modify",
    "explanation": "Append policy changes applicable create/update requests; it does not retroactively add tags to every existing resource. Modify plus remediation is designed for existing resources.",
    "tip": "Append on request; modify/remediate existing.",
    "url": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-modify"
  },
  "90": {
    "title": "Traffic Manager vs Traffic Analytics",
    "explanation": "Traffic Manager is DNS-based routing, not flow-log analysis. Traffic Analytics uses Network Watcher and related data resources; check current permissions.",
    "tip": "Traffic Manager routes; Traffic Analytics observes.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/traffic-analytics"
  },
  "91": {
    "title": "Administrative units",
    "explanation": "Administrative units scope supported Entra administrative roles to a subset of directory objects, such as users in an office. Management groups organize subscriptions instead.",
    "tip": "AU = people scope; MG = subscription scope.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/administrative-units"
  },
  "92": {
    "title": "Logic App creation",
    "explanation": "The relevant Logic App Contributor role at the resource group can manage supported Logic App workflows. Hosting type and dependencies affect permissions.",
    "tip": "Service contributor + correct scope.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/integration"
  },
  "93": {
    "title": "Access delegation vs resource deletion",
    "explanation": "A role assignment is a separate management operation from deleting a VM. Evaluate all applicable roles at the specific resource scope.",
    "tip": "Role permission + scope = effective access.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/overview"
  },
  "94": {
    "title": "Owner vs Contributor",
    "explanation": "Owner can ordinarily assign roles within its scope; Contributor and Network Contributor generally cannot. RBAC Administrator is more narrowly focused on access management.",
    "tip": "Owner = manage resources and access.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles"
  },
  "95": {
    "title": "DataActions",
    "explanation": "Actions governs control-plane operations; DataActions governs supported data-plane operations. AssignableScopes controls where the role can be assigned.",
    "tip": "Actions = resource; DataActions = contents.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/role-definitions"
  },
  "96": {
    "title": "SMB prerequisites",
    "explanation": "To enable AD DS-backed SMB authorization, configure the supported identity-based authentication method for the storage account, then assign share and file permissions.",
    "tip": "Identity source first, permissions second.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-active-directory-overview"
  },
  "97": {
    "title": "Management group inheritance",
    "explanation": "Assign access-management permissions at the highest appropriate management group to cover descendant subscriptions, including future ones. Use only the needed access-management role.",
    "tip": "One parent assignment → descendant inheritance.",
    "url": "https://learn.microsoft.com/en-us/azure/governance/management-groups/overview"
  },
  "98": {
    "title": "Policy scope and exclusions",
    "explanation": "Policies can be assigned at supported Azure scopes; excluded resource scopes must fall within the assignment scope. Check the actual hierarchy in the exhibit.",
    "tip": "Assignment flows down; exclusion carves out.",
    "url": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/assignment-structure"
  },
  "99": {
    "title": "Tenant boundary",
    "explanation": "Directory roles are tenant-specific. An administrator from another tenant needs an identity and appropriate permissions in the target tenant to create users.",
    "tip": "Tenant A admin ≠ tenant B admin.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/permissions-reference"
  },
  "100": {
    "title": "New tenant authorization",
    "explanation": "Do not assume existing subscription or directory roles carry over to a newly created tenant. Establish the target-tenant identity and role first.",
    "tip": "New tenant = new authorization boundary.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/permissions-reference"
  }
};
