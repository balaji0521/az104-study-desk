/* Original concept comparisons, not a source-question answer key. */
window.az104Comparisons = {
  "g1": [
    {
      "goal": "Require MFA before granting access to selected users",
      "solution": "Conditional Access grant control",
      "result": "Y",
      "why": "Checks identity at entry"
    },
    {
      "goal": "Require MFA before granting access to selected users",
      "solution": "Session controls alone",
      "result": "N",
      "why": "Controls the session after access"
    },
    {
      "goal": "Control sign-in frequency",
      "solution": "Session controls",
      "result": "Y",
      "why": "Manages the established session"
    },
    {
      "goal": "Let users reset their own password",
      "solution": "SSPR",
      "result": "Y",
      "why": "Self-service reset, not RBAC"
    }
  ],
  "g2": [
    {
      "goal": "Automatically include users whose department is Finance",
      "solution": "Dynamic user group",
      "result": "Y",
      "why": "Rule evaluates user attributes"
    },
    {
      "goal": "Automatically include new Finance users",
      "solution": "Assigned group with no automation",
      "result": "N",
      "why": "Requires manual membership changes"
    },
    {
      "goal": "License users inside a nested group",
      "solution": "License assigned only to outer group",
      "result": "N",
      "why": "Group-based licensing does not process nested membership"
    },
    {
      "goal": "Expire inactive Microsoft 365 groups",
      "solution": "Group expiration policy",
      "result": "Y",
      "why": "Targets supported group lifecycle"
    }
  ],
  "g3": [
    {
      "goal": "Invite external partners using their own identities",
      "solution": "B2B guest invitation",
      "result": "Y",
      "why": "Guest redeems invitation"
    },
    {
      "goal": "Invite many external partners",
      "solution": "Bulk create ordinary member users",
      "result": "N",
      "why": "Use bulk invitation instead"
    },
    {
      "goal": "Sync new users from on-premises AD",
      "solution": "Entra Connect Delta synchronization",
      "result": "Y",
      "why": "Processes changes"
    },
    {
      "goal": "Start Entra cloud synchronization",
      "solution": "Restart Netlogon alone",
      "result": "N",
      "why": "Not the Entra synchronization scheduler"
    },
    {
      "goal": "Verify custom domain ownership",
      "solution": "Publish supplied TXT or MX record",
      "result": "Y",
      "why": "DNS verification proves ownership"
    }
  ],
  "g4": [
    {
      "goal": "Manage ordinary directory users in target tenant",
      "solution": "User Administrator in that tenant",
      "result": "Y",
      "why": "Appropriate directory role"
    },
    {
      "goal": "Manage Azure subscription resources",
      "solution": "Global Administrator alone",
      "result": "N",
      "why": "Needs Azure RBAC or authorized elevation"
    },
    {
      "goal": "Manage local admin rights on Entra-joined devices",
      "solution": "Entra Joined Device Local Administrator",
      "result": "Y",
      "why": "Device local admin role"
    },
    {
      "goal": "Manage users in tenant B",
      "solution": "Admin role only in tenant A",
      "result": "N",
      "why": "Different identity boundary"
    }
  ],
  "g5": [
    {
      "goal": "Manage resources and assign roles",
      "solution": "Owner at required scope",
      "result": "Y",
      "why": "Includes resource and access management"
    },
    {
      "goal": "Assign Azure RBAC roles",
      "solution": "Contributor alone",
      "result": "N",
      "why": "Normally lacks roleAssignments/write"
    },
    {
      "goal": "Only delegate access",
      "solution": "RBAC Administrator at required scope",
      "result": "Y",
      "why": "Access-focused role"
    },
    {
      "goal": "View resources without editing",
      "solution": "Reader",
      "result": "Y",
      "why": "Management-plane read only"
    },
    {
      "goal": "Modify a sibling resource group",
      "solution": "Contributor assigned only to another RG",
      "result": "N",
      "why": "Scope inherits downward, not sideways"
    }
  ],
  "g6": [
    {
      "goal": "VM reads Key Vault without embedded password",
      "solution": "Managed identity + secret access permission",
      "result": "Y",
      "why": "Obtains token using identity"
    },
    {
      "goal": "VM reads secret",
      "solution": "Enable managed identity alone",
      "result": "N",
      "why": "Still needs vault authorization and connectivity"
    },
    {
      "goal": "Deploy password securely using ARM",
      "solution": "Key Vault secret reference and required deployment permissions",
      "result": "Y",
      "why": "Template refers to secret"
    }
  ],
  "g7": [
    {
      "goal": "Prevent accidental deletion while allowing updates",
      "solution": "CanNotDelete lock",
      "result": "Y",
      "why": "Blocks management-plane deletion"
    },
    {
      "goal": "Prevent resource modifications",
      "solution": "CanNotDelete lock alone",
      "result": "N",
      "why": "Updates are still allowed"
    },
    {
      "goal": "Restrict deployment to approved locations",
      "solution": "Azure Policy Deny",
      "result": "Y",
      "why": "Enforces configuration"
    },
    {
      "goal": "Classify VMs by department without moving them",
      "solution": "Resource tags",
      "result": "Y",
      "why": "Labels resources"
    },
    {
      "goal": "Automatically fix tags on existing resources",
      "solution": "Append policy alone",
      "result": "N",
      "why": "Use appropriate Modify + remediation"
    }
  ],
  "g8": [
    {
      "goal": "Find underutilized resources and cost savings",
      "solution": "Azure Advisor",
      "result": "Y",
      "why": "Provides optimization recommendations"
    },
    {
      "goal": "Explore actual spending",
      "solution": "Cost Analysis",
      "result": "Y",
      "why": "Shows usage costs"
    },
    {
      "goal": "Notify when monthly spending exceeds target",
      "solution": "Budget alert",
      "result": "Y",
      "why": "Triggers notification"
    },
    {
      "goal": "Automatically stop all resources when budget reached",
      "solution": "Budget alone",
      "result": "N",
      "why": "Requires separately configured automation"
    }
  ],
  "g9": [
    {
      "goal": "Keep three copies in one physical location",
      "solution": "LRS",
      "result": "Y",
      "why": "Local replication"
    },
    {
      "goal": "Survive primary-region zone failure",
      "solution": "ZRS",
      "result": "Y",
      "why": "Copies across zones"
    },
    {
      "goal": "Retain secondary-region copy",
      "solution": "GRS",
      "result": "Y",
      "why": "Asynchronous geo replication"
    },
    {
      "goal": "Read secondary region before failover",
      "solution": "GRS without read access",
      "result": "N",
      "why": "Use read-access redundancy"
    },
    {
      "goal": "Read secondary plus primary-zone resilience",
      "solution": "RA-GZRS",
      "result": "Y",
      "why": "Read access and zonal redundancy"
    }
  ],
  "g10": [
    {
      "goal": "Store general blob/file/queue/table data",
      "solution": "Standard GPv2",
      "result": "Y",
      "why": "General-purpose services"
    },
    {
      "goal": "Need premium block blob storage",
      "solution": "BlockBlobStorage",
      "result": "Y",
      "why": "Specialized premium account"
    },
    {
      "goal": "Read archived blob immediately",
      "solution": "Archive tier without rehydration",
      "result": "N",
      "why": "Offline data must be rehydrated"
    },
    {
      "goal": "Store infrequently accessed online data",
      "solution": "Cool or Cold tier",
      "result": "Y",
      "why": "Online access with different cost tradeoffs"
    }
  ],
  "g11": [
    {
      "goal": "Automatically move older eligible blobs to a cheaper tier",
      "solution": "Lifecycle policy",
      "result": "Y",
      "why": "Age-based rules"
    },
    {
      "goal": "Recover earlier content after overwrite",
      "solution": "Blob versioning",
      "result": "Y",
      "why": "Previous versions retained"
    },
    {
      "goal": "Prevent modifications for one year",
      "solution": "Ordinary SAS access policy",
      "result": "N",
      "why": "Does not enforce immutability"
    },
    {
      "goal": "Prevent modifications for one year",
      "solution": "Time-based immutability",
      "result": "Y",
      "why": "WORM retention"
    },
    {
      "goal": "Delete and archive actions both eligible",
      "solution": "Archive takes precedence over deletion",
      "result": "N",
      "why": "Deletion takes precedence"
    }
  ],
  "g12": [
    {
      "goal": "Give temporary access to specific blob",
      "solution": "Scoped SAS with expiry",
      "result": "Y",
      "why": "Delegated access"
    },
    {
      "goal": "Read blob content using Entra identity",
      "solution": "Management-plane Reader alone",
      "result": "N",
      "why": "Needs blob data role"
    },
    {
      "goal": "Write and delete blob content",
      "solution": "Storage Blob Data Contributor",
      "result": "Y",
      "why": "Data-plane rights"
    },
    {
      "goal": "Restrict supported blob access by index tag",
      "solution": "ABAC condition on data-role assignment",
      "result": "Y",
      "why": "Attribute-based restriction"
    },
    {
      "goal": "Regenerate account keys",
      "solution": "Storage Account Key Operator Service Role",
      "result": "Y",
      "why": "Includes regeneration permission"
    }
  ],
  "g13": [
    {
      "goal": "Use different encryption keys for containers",
      "solution": "Encryption scopes",
      "result": "Y",
      "why": "Per blob/container scope"
    },
    {
      "goal": "Use an arbitrary elliptic curve key for Storage CMK",
      "solution": "EC key",
      "result": "N",
      "why": "Storage CMK supports specified RSA/RSA-HSM keys"
    },
    {
      "goal": "Use customer-controlled encryption keys",
      "solution": "Supported Key Vault CMK + required identity permission",
      "result": "Y",
      "why": "Key remains customer managed"
    }
  ],
  "g14": [
    {
      "goal": "Copy eligible blocks into another chosen storage account",
      "solution": "Object replication with prerequisites",
      "result": "Y",
      "why": "Source change feed and versioning on both"
    },
    {
      "goal": "Configure object replication",
      "solution": "Only enable destination versioning",
      "result": "N",
      "why": "Source change feed and both versioning are required"
    },
    {
      "goal": "Generate daily CSV of blobs",
      "solution": "Blob inventory",
      "result": "Y",
      "why": "Reports blob metadata"
    }
  ],
  "g15": [
    {
      "goal": "Copy local folder and children to blob storage",
      "solution": "azcopy copy --recursive",
      "result": "Y",
      "why": "Transfers directory contents with authorization"
    },
    {
      "goal": "Manage blobs visually",
      "solution": "Storage Explorer",
      "result": "Y",
      "why": "GUI"
    },
    {
      "goal": "Import offline files by shipping drives",
      "solution": "Azure Import/Export to Azure Files",
      "result": "Y",
      "why": "Supported import target"
    },
    {
      "goal": "Export Azure file share using physical Import/Export",
      "solution": "Azure Files export",
      "result": "N",
      "why": "Physical export supports blobs"
    },
    {
      "goal": "Upload data anonymously",
      "solution": "Container public read setting alone",
      "result": "N",
      "why": "Read access does not grant writes"
    }
  ],
  "g16": [
    {
      "goal": "Mount an Azure SMB share",
      "solution": "TCP 445 and valid authentication",
      "result": "Y",
      "why": "SMB transport"
    },
    {
      "goal": "Authorize domain user to read a specific file",
      "solution": "Share permission alone, regardless of ACL",
      "result": "N",
      "why": "File ACL also applies"
    },
    {
      "goal": "Provide SMB access to AD users",
      "solution": "Supported identity source + share permission + ACL",
      "result": "Y",
      "why": "All required authorization layers"
    },
    {
      "goal": "Access file REST endpoint via HTTPS",
      "solution": "TCP 443",
      "result": "Y",
      "why": "REST is distinct from SMB"
    }
  ],
  "g17": [
    {
      "goal": "Sync a Windows Server folder with Azure Files",
      "solution": "Agent + registration + server endpoint in sync group",
      "result": "Y",
      "why": "Connects local folder to cloud endpoint"
    },
    {
      "goal": "Sync every folder automatically",
      "solution": "Register server only",
      "result": "N",
      "why": "Folder needs server endpoint"
    },
    {
      "goal": "Add multiple servers to same sync group",
      "solution": "Multiple supported server endpoints",
      "result": "Y",
      "why": "One cloud endpoint, many servers"
    },
    {
      "goal": "Add two different cloud shares to one sync group",
      "solution": "Two cloud endpoints",
      "result": "N",
      "why": "Only one cloud endpoint per group"
    }
  ],
  "g18": [
    {
      "goal": "Access Blob Storage through private IP with public access disabled",
      "solution": "Blob private endpoint + private DNS + authorization",
      "result": "Y",
      "why": "Private service endpoint"
    },
    {
      "goal": "Access Storage using a private service IP",
      "solution": "Service endpoint alone",
      "result": "N",
      "why": "Service retains public endpoint"
    },
    {
      "goal": "Restrict supported public storage endpoint to a subnet",
      "solution": "Service endpoint + storage firewall rule",
      "result": "Y",
      "why": "Subnet identity"
    },
    {
      "goal": "Bypass storage network firewall",
      "solution": "SAS token alone",
      "result": "N",
      "why": "Network and data authorization both apply"
    }
  ],
  "g19": [
    {
      "goal": "View original ARM template from previous deployment",
      "solution": "Deployment history",
      "result": "Y",
      "why": "Recorded deployment"
    },
    {
      "goal": "View exact original template",
      "solution": "Export current resource template alone",
      "result": "N",
      "why": "Export represents current configuration"
    },
    {
      "goal": "Deploy template to existing RG",
      "solution": "New-AzResourceGroupDeployment",
      "result": "Y",
      "why": "RG scope"
    },
    {
      "goal": "Create resource groups from template",
      "solution": "Subscription-level deployment",
      "result": "Y",
      "why": "Subscription scope"
    },
    {
      "goal": "Specify deployment order",
      "solution": "dependsOn",
      "result": "Y",
      "why": "Dependency graph"
    }
  ],
  "g20": [
    {
      "goal": "Move a VM to another VNet",
      "solution": "Supported recreation using retained disks and target NIC",
      "result": "Y",
      "why": "New network attachment"
    },
    {
      "goal": "Move a VM to another VNet",
      "solution": "Move resource group alone",
      "result": "N",
      "why": "Does not change VNet"
    },
    {
      "goal": "Attach NIC from another region",
      "solution": "Same RG but different region",
      "result": "N",
      "why": "NIC/VM/VNet must meet location constraints"
    },
    {
      "goal": "Move resources between RGs without changing region",
      "solution": "Supported ARM resource move",
      "result": "Y",
      "why": "Changes management scope"
    }
  ],
  "g21": [
    {
      "goal": "Move VM onto another physical host",
      "solution": "Redeploy",
      "result": "Y",
      "why": "New host"
    },
    {
      "goal": "Move VM onto another physical host",
      "solution": "Restart or subscription move alone",
      "result": "N",
      "why": "No host relocation guarantee"
    },
    {
      "goal": "Increase CPU or memory",
      "solution": "Resize to supported VM SKU",
      "result": "Y",
      "why": "Compute capacity changes"
    },
    {
      "goal": "Keep files on temporary disk after redeploy",
      "solution": "Assume local temporary disk persists",
      "result": "N",
      "why": "Temporary data can be lost"
    }
  ],
  "g22": [
    {
      "goal": "Reduce shared hardware failures within availability set",
      "solution": "Fault domains",
      "result": "Y",
      "why": "Hardware isolation"
    },
    {
      "goal": "Spread planned maintenance",
      "solution": "Update domains",
      "result": "Y",
      "why": "Maintenance grouping"
    },
    {
      "goal": "Survive one datacenter-zone failure",
      "solution": "Replicas in separate zones",
      "result": "Y",
      "why": "Zone resilience with resilient app design"
    },
    {
      "goal": "Minimize physical latency between VMs",
      "solution": "Proximity Placement Group",
      "result": "Y",
      "why": "Physical proximity"
    },
    {
      "goal": "Move existing VM to new availability set",
      "solution": "Ordinary Redeploy",
      "result": "N",
      "why": "Redeploy changes host, not set membership"
    }
  ],
  "g23": [
    {
      "goal": "Encrypt VM data at host including supported cache/temp paths",
      "solution": "Encryption at host",
      "result": "Y",
      "why": "Host-level encryption"
    },
    {
      "goal": "Historical guest volume encryption requirement",
      "solution": "BitLocker/dm-crypt via supported ADE scenario",
      "result": "Y",
      "why": "Guest-level encryption; legacy ADE retiring"
    },
    {
      "goal": "Wrap a disk encryption key",
      "solution": "Key encryption key (KEK)",
      "result": "Y",
      "why": "Wraps key material"
    },
    {
      "goal": "Replace guest-volume encryption with host encryption for portability",
      "solution": "Assume same behavior outside Azure",
      "result": "N",
      "why": "Different encryption layers"
    }
  ],
  "g24": [
    {
      "goal": "Run software installation on first Linux boot",
      "solution": "cloud-init custom data",
      "result": "Y",
      "why": "Initial provisioning"
    },
    {
      "goal": "Install NGINX automatically on VMSS instances",
      "solution": "Custom Script Extension in model",
      "result": "Y",
      "why": "Executes script on provisioned instances"
    },
    {
      "goal": "Apply declared supported DSC configuration",
      "solution": "DSC extension",
      "result": "Y",
      "why": "Applies desired state"
    },
    {
      "goal": "Install NGINX on instances",
      "solution": "Only publish DSC package",
      "result": "N",
      "why": "Publishing stages package, does not apply it"
    },
    {
      "goal": "Execute guest extension on deallocated VM",
      "solution": "Configure extension without starting VM",
      "result": "N",
      "why": "Guest must be running with healthy agent"
    }
  ],
  "g25": [
    {
      "goal": "Increase capacity of each VM",
      "solution": "Scale up",
      "result": "Y",
      "why": "Bigger SKU"
    },
    {
      "goal": "Increase count of instances under load",
      "solution": "Scale out",
      "result": "Y",
      "why": "More instances"
    },
    {
      "goal": "Scale above configured maximum",
      "solution": "Autoscale rule alone",
      "result": "N",
      "why": "Maximum is enforced"
    },
    {
      "goal": "Control rollout of model changes on Uniform VMSS",
      "solution": "Upgrade policy",
      "result": "Y",
      "why": "Determines rollout behavior"
    }
  ],
  "g26": [
    {
      "goal": "Test new web app release without replacing production",
      "solution": "Deployment slot on supported tier",
      "result": "Y",
      "why": "Separate live endpoint"
    },
    {
      "goal": "Rollback after bad production slot swap",
      "solution": "Swap back if old slot intact",
      "result": "Y",
      "why": "Reverses deployed version"
    },
    {
      "goal": "Enable slots on unsupported plan",
      "solution": "Add more instances only",
      "result": "N",
      "why": "Need supported plan tier"
    },
    {
      "goal": "Share hosting plan across apps",
      "solution": "Same compatible OS, region and tier",
      "result": "Y",
      "why": "Shares compute capacity"
    },
    {
      "goal": "Scale web app to more instances automatically",
      "solution": "Supported autoscale configuration",
      "result": "Y",
      "why": "Changes instance count"
    }
  ],
  "g27": [
    {
      "goal": "App Service reaches private database in VNet",
      "solution": "VNet integration + DNS/routes",
      "result": "Y",
      "why": "Outbound connectivity"
    },
    {
      "goal": "Make web app inbound endpoint private",
      "solution": "VNet integration alone",
      "result": "N",
      "why": "Use private endpoint or appropriate access restriction"
    },
    {
      "goal": "Verify App Service custom domain ownership",
      "solution": "Required asuid TXT record",
      "result": "Y",
      "why": "Ownership proof"
    },
    {
      "goal": "Route custom hostname to app",
      "solution": "Correct CNAME or A record",
      "result": "Y",
      "why": "DNS mapping"
    },
    {
      "goal": "Bind TLS for custom hostname",
      "solution": "Certificate covering hostname",
      "result": "Y",
      "why": "Hostname must match"
    }
  ],
  "g28": [
    {
      "goal": "Deploy YAML workload to AKS",
      "solution": "kubectl apply -f file.yaml",
      "result": "Y",
      "why": "Sends manifest to Kubernetes API"
    },
    {
      "goal": "Deploy YAML workload to AKS",
      "solution": "Only az aks get-credentials",
      "result": "N",
      "why": "Only configures access"
    },
    {
      "goal": "Scale pods on utilization",
      "solution": "HPA",
      "result": "Y",
      "why": "Pod replicas"
    },
    {
      "goal": "Add nodes when pods cannot schedule",
      "solution": "Cluster autoscaler",
      "result": "Y",
      "why": "Node pool capacity"
    },
    {
      "goal": "Allow extra nodes during upgrade",
      "solution": "max-surge",
      "result": "Y",
      "why": "Temporary upgrade capacity"
    }
  ],
  "g29": [
    {
      "goal": "Replicate ACR to another region",
      "solution": "Premium registry geo-replication",
      "result": "Y",
      "why": "Premium feature"
    },
    {
      "goal": "Allow AKS workload to pull private image",
      "solution": "Grant appropriate pull permissions to actual identity",
      "result": "Y",
      "why": "Image access authorization"
    },
    {
      "goal": "Fix missing image pull permission",
      "solution": "Enable private endpoint alone",
      "result": "N",
      "why": "Connectivity does not grant authorization"
    },
    {
      "goal": "Upload locally built image",
      "solution": "Login, tag and push to ACR",
      "result": "Y",
      "why": "Image delivery"
    }
  ],
  "g30": [
    {
      "goal": "Run a standalone container group without VM management",
      "solution": "ACI",
      "result": "Y",
      "why": "Managed group execution"
    },
    {
      "goal": "Event-driven scaling including supported scale to zero",
      "solution": "Container Apps",
      "result": "Y",
      "why": "Replica scaling rules"
    },
    {
      "goal": "Use legacy Consumption-only Container Apps environment with /27 subnet",
      "solution": "/27 only",
      "result": "N",
      "why": "Legacy consumption-only needs /23 or larger"
    },
    {
      "goal": "Use workload profiles environment with supported minimum subnet",
      "solution": "/27 or larger dedicated subnet",
      "result": "Y",
      "why": "Current workload profiles requirements"
    }
  ],
  "g31": [
    {
      "goal": "Connect two nonoverlapping VNets privately",
      "solution": "VNet peering",
      "result": "Y",
      "why": "Backbone connectivity with allowed routes/rules"
    },
    {
      "goal": "Connect spokes through hub using peering alone",
      "solution": "No additional routing or peering",
      "result": "N",
      "why": "Peering not transitive"
    },
    {
      "goal": "Peer ordinary full VNets with overlapping CIDRs",
      "solution": "Create peering as-is",
      "result": "N",
      "why": "Resolve overlap first"
    },
    {
      "goal": "Expand existing peered VNet address space",
      "solution": "Resize then synchronize remote peerings",
      "result": "Y",
      "why": "Supported current workflow"
    }
  ],
  "g32": [
    {
      "goal": "Allow inbound RDP with both subnet and NIC NSGs",
      "solution": "Both applicable NSGs allow destination 3389",
      "result": "Y",
      "why": "Both layers must permit"
    },
    {
      "goal": "Subnet denies RDP but NIC allows",
      "solution": "NIC rule overrides subnet deny",
      "result": "N",
      "why": "No cross-NSG override"
    },
    {
      "goal": "Permit HTTPS before broad deny",
      "solution": "Matching allow priority 100; deny priority 300",
      "result": "Y",
      "why": "Lowest numeric match wins"
    },
    {
      "goal": "Group application NICs for rules",
      "solution": "Application Security Group",
      "result": "Y",
      "why": "ASG groups, NSG enforces"
    },
    {
      "goal": "Return traffic for an allowed established flow",
      "solution": "Stateful NSG",
      "result": "Y",
      "why": "Reply does not need new reverse allow"
    }
  ],
  "g33": [
    {
      "goal": "Connect an individual computer to Azure privately over internet",
      "solution": "P2S VPN",
      "result": "Y",
      "why": "Individual client"
    },
    {
      "goal": "Connect an entire branch network over encrypted internet",
      "solution": "S2S VPN",
      "result": "Y",
      "why": "Network-to-network tunnel"
    },
    {
      "goal": "Dedicated private on-premises connectivity",
      "solution": "ExpressRoute",
      "result": "Y",
      "why": "Dedicated connectivity"
    },
    {
      "goal": "Certificate-authenticated P2S client lacks cert",
      "solution": "Join Entra ID alone",
      "result": "N",
      "why": "Needs trusted client certificate"
    },
    {
      "goal": "Spoke uses hub VPN gateway",
      "solution": "Hub allow transit + spoke use remote gateway",
      "result": "Y",
      "why": "Correct peering roles"
    }
  ],
  "g34": [
    {
      "goal": "Same client IP should prefer same healthy backend",
      "solution": "Client IP persistence",
      "result": "Y",
      "why": "Source-based affinity"
    },
    {
      "goal": "Same client and protocol should prefer same backend",
      "solution": "Client IP and protocol",
      "result": "Y",
      "why": "Three-tuple hash"
    },
    {
      "goal": "Maintain same backend affinity",
      "solution": "Health probe alone",
      "result": "N",
      "why": "Only checks health"
    },
    {
      "goal": "Maintain same backend affinity",
      "solution": "Idle timeout",
      "result": "N",
      "why": "Controls inactive flow lifetime"
    },
    {
      "goal": "Guarantee session survival after backend failure",
      "solution": "Client IP persistence alone",
      "result": "N",
      "why": "Healthy backend changes can break affinity"
    }
  ],
  "g35": [
    {
      "goal": "Distribute TCP/UDP traffic across healthy VMs",
      "solution": "Standard Load Balancer",
      "result": "Y",
      "why": "Layer 4"
    },
    {
      "goal": "Route HTTP requests by URL path",
      "solution": "Application Gateway",
      "result": "Y",
      "why": "Layer 7"
    },
    {
      "goal": "Protect web app from SQL injection",
      "solution": "WAF",
      "result": "Y",
      "why": "HTTP attack filtering"
    },
    {
      "goal": "Forward one frontend port to specific VM",
      "solution": "Inbound NAT rule",
      "result": "Y",
      "why": "Specific backend mapping"
    },
    {
      "goal": "Allow all user traffic",
      "solution": "AzureLoadBalancer service tag alone",
      "result": "N",
      "why": "Tag is for probe traffic"
    }
  ],
  "g36": [
    {
      "goal": "Manage VM through browser without target public IP",
      "solution": "Azure Bastion",
      "result": "Y",
      "why": "Private target connectivity"
    },
    {
      "goal": "Browser connects to public Bastion",
      "solution": "HTTPS TCP 443",
      "result": "Y",
      "why": "Browser entry"
    },
    {
      "goal": "Bastion connects to Windows VM",
      "solution": "TCP 443 only on target NSG",
      "result": "N",
      "why": "RDP normally uses 3389"
    },
    {
      "goal": "Bastion connects to Linux VM",
      "solution": "TCP 22 allowed from appropriate Bastion scope",
      "result": "Y",
      "why": "SSH"
    },
    {
      "goal": "Create new dedicated Bastion subnet",
      "solution": "/27 only",
      "result": "N",
      "why": "/26 or larger required"
    }
  ],
  "g37": [
    {
      "goal": "Route subnet outbound traffic through firewall",
      "solution": "UDR to firewall private IP + firewall policy",
      "result": "Y",
      "why": "Directs and filters traffic"
    },
    {
      "goal": "Use VM as NVA forwarding traffic",
      "solution": "Enable NIC and guest IP forwarding + routes",
      "result": "Y",
      "why": "Enables packet forwarding"
    },
    {
      "goal": "Route through NVA",
      "solution": "NSG alone",
      "result": "N",
      "why": "Filters traffic, does not set next hop"
    }
  ],
  "g38": [
    {
      "goal": "Map hostname to IPv4 address",
      "solution": "A record",
      "result": "Y",
      "why": "Address mapping"
    },
    {
      "goal": "Alias hostname to another name",
      "solution": "CNAME",
      "result": "Y",
      "why": "Name alias"
    },
    {
      "goal": "Reverse lookup IP to hostname",
      "solution": "PTR",
      "result": "Y",
      "why": "Reverse lookup"
    },
    {
      "goal": "Automatically register private VM DNS names",
      "solution": "Private DNS registration-enabled VNet link",
      "result": "Y",
      "why": "Creates eligible records"
    },
    {
      "goal": "NIC has custom DNS but VNet uses Azure DNS",
      "solution": "Assume VNet DNS always wins",
      "result": "N",
      "why": "NIC setting overrides"
    }
  ],
  "g39": [
    {
      "goal": "Identify exact security rule allowing/denying flow",
      "solution": "IP Flow Verify",
      "result": "Y",
      "why": "Rule-level evaluation"
    },
    {
      "goal": "Test one end-to-end connection",
      "solution": "Connection Troubleshoot",
      "result": "Y",
      "why": "Reachability test"
    },
    {
      "goal": "Continuously measure RTT",
      "solution": "Connection Monitor",
      "result": "Y",
      "why": "Recurring tests"
    },
    {
      "goal": "Capture individual network packets",
      "solution": "Packet Capture",
      "result": "Y",
      "why": "Packet-level evidence"
    },
    {
      "goal": "Capture individual packets",
      "solution": "Connection Monitor alone",
      "result": "N",
      "why": "Only synthetic connectivity measurements"
    }
  ],
  "g40": [
    {
      "goal": "Start new Azure network flow logging",
      "solution": "VNet flow logs",
      "result": "Y",
      "why": "Current new-deployment approach"
    },
    {
      "goal": "Create new NSG flow logs in 2026",
      "solution": "NSG flow log creation",
      "result": "N",
      "why": "Creation retired"
    },
    {
      "goal": "Analyze recorded flow metadata",
      "solution": "Traffic Analytics with compatible storage and workspace",
      "result": "Y",
      "why": "Raw flows plus analytics"
    },
    {
      "goal": "Inspect every packet payload",
      "solution": "Flow logs alone",
      "result": "N",
      "why": "Metadata, not packet payload"
    }
  ],
  "g41": [
    {
      "goal": "Collect Windows System guest events",
      "solution": "AMA + DCR + destination workspace",
      "result": "Y",
      "why": "Guest collection pipeline"
    },
    {
      "goal": "Collect guest events",
      "solution": "Resource diagnostic settings alone",
      "result": "N",
      "why": "Platform/resource logs differ"
    },
    {
      "goal": "Filter Windows events before ingestion",
      "solution": "XPath in DCR",
      "result": "Y",
      "why": "Pre-ingestion filtering"
    },
    {
      "goal": "Query collected records",
      "solution": "KQL",
      "result": "Y",
      "why": "Post-ingestion analysis"
    },
    {
      "goal": "Select specific output columns",
      "solution": "KQL project",
      "result": "Y",
      "why": "where filters rows, project columns"
    }
  ],
  "g42": [
    {
      "goal": "Send email when CPU exceeds threshold",
      "solution": "Metric alert + action group",
      "result": "Y",
      "why": "Detection plus notification"
    },
    {
      "goal": "Suppress maintenance notifications but retain alert records",
      "solution": "Alert processing rule",
      "result": "Y",
      "why": "Suppresses actions"
    },
    {
      "goal": "Detect VM management configuration changes",
      "solution": "Activity Log alert with matching operation/scope",
      "result": "Y",
      "why": "Control-plane events"
    },
    {
      "goal": "Detect guest OS error",
      "solution": "Activity Log alone",
      "result": "N",
      "why": "Guest log collection and log alert needed"
    }
  ],
  "g43": [
    {
      "goal": "Investigate slow application code",
      "solution": "Application Insights Profiler",
      "result": "Y",
      "why": "Execution timing"
    },
    {
      "goal": "Test web endpoint availability",
      "solution": "Application Insights availability test",
      "result": "Y",
      "why": "Synthetic requests"
    },
    {
      "goal": "Query SQL resource logs with KQL",
      "solution": "Diagnostic settings to Log Analytics",
      "result": "Y",
      "why": "Queryable destination"
    },
    {
      "goal": "Query logs using only archive storage as workspace",
      "solution": "Storage account alone",
      "result": "N",
      "why": "Archival destination differs from Log Analytics"
    }
  ],
  "g44": [
    {
      "goal": "Protect entire Azure VM",
      "solution": "Recovery Services vault + compatible policy",
      "result": "Y",
      "why": "VM backup"
    },
    {
      "goal": "Back up individual managed disk",
      "solution": "Backup vault with necessary identity permissions",
      "result": "Y",
      "why": "Disk backup"
    },
    {
      "goal": "Protect Azure Files share",
      "solution": "Recovery Services vault",
      "result": "Y",
      "why": "File share backup"
    },
    {
      "goal": "Use VM vault in arbitrary region",
      "solution": "Ignore actual VM region",
      "result": "N",
      "why": "Regional/subscription requirements"
    },
    {
      "goal": "Protect critical vault operations with separate authorization",
      "solution": "Resource Guard + MUA",
      "result": "Y",
      "why": "Additional authorization boundary"
    }
  ],
  "g45": [
    {
      "goal": "Recover deleted files from VM recovery point",
      "solution": "File Recovery mount and copy",
      "result": "Y",
      "why": "File-level restore"
    },
    {
      "goal": "Fail over supported VM to secondary region",
      "solution": "Azure Site Recovery",
      "result": "Y",
      "why": "Replication and failover"
    },
    {
      "goal": "Restore corrupted VM with minimal disruption",
      "solution": "Restore separately, validate, cut over",
      "result": "Y",
      "why": "Preserves current VM during recovery"
    },
    {
      "goal": "Recover a previous disk point",
      "solution": "Assume all newer disk changes persist",
      "result": "N",
      "why": "Restore rolls back data"
    }
  ],
  "g46": [
    {
      "goal": "Exclude folder from supported App Service custom backup",
      "solution": "_backup.filter",
      "result": "Y",
      "why": "Defines exclusions"
    },
    {
      "goal": "Choose supported storage and retention for custom backup",
      "solution": "Configure backup destination and policy",
      "result": "Y",
      "why": "Backup configuration"
    },
    {
      "goal": "Keep backup indefinitely",
      "solution": "Assume every nonzero retention setting is indefinite",
      "result": "N",
      "why": "Retention controls expiration"
    }
  ],
  "g47": [
    {
      "goal": "Deploy marketplace image with unaccepted legal terms",
      "solution": "Accept required plan terms in subscription",
      "result": "Y",
      "why": "Satisfies terms prerequisite"
    },
    {
      "goal": "Use Gallery image in target region",
      "solution": "Compatible replicated image version",
      "result": "Y",
      "why": "Version controls replication"
    },
    {
      "goal": "Create reusable deployable image using only image definition",
      "solution": "Definition alone",
      "result": "N",
      "why": "Need actual image version"
    }
  ]
};
