/* Original technical concept revision notes; not an independently verified answer key. */
window.az104ConceptNotes=Object.assign(window.az104ConceptNotes||{}, {
  "501": {
    "title": "Client IP affinity",
    "explanation": "Client IP persistence hashes connections by source and destination IP. Backend health or pool changes can affect the selected server.",
    "tip": "Affinity = distribution, not stored session state.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/distribution-mode-concepts"
  },
  "502": {
    "title": "Load balancer persistence",
    "explanation": "Client IP persistence improves repeat backend selection; None uses the default five-tuple hash. Idle timeout is unrelated.",
    "tip": "Sticky backend → Client IP.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/distribution-mode-concepts"
  },
  "503": {
    "title": "DSC deployment",
    "explanation": "Publishing a DSC package only stages it. The DSC extension applies configuration on VMs; for modern provisioning consider supported Custom Script or Machine Configuration.",
    "tip": "Publish stages; extension executes.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/extensions/dsc-overview"
  },
  "504": {
    "title": "Custom Script Extension",
    "explanation": "Place an installation script in the scale set extension profile so eligible instances run it during provisioning.",
    "tip": "VMSS model + script = repeatable installation.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/tutorial-install-apps-template"
  },
  "505": {
    "title": "Multi-user authorization",
    "explanation": "Resource Guard adds a separate authorization boundary for critical backup operations. Create it and configure MUA on the vault; separate administrative privileges.",
    "tip": "Vault protects data; Resource Guard protects critical operations.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/multi-user-authorization"
  },
  "506": {
    "title": "Load balancer probe rules",
    "explanation": "AzureLoadBalancer service tag represents health-probe traffic, not all forwarded user traffic. If a rule blocks probes, allowing them may restore healthy backend status; verify the actual exhibit and client rule.",
    "tip": "Probe traffic and client traffic need separate checks.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-custom-probe-overview"
  },
  "507": {
    "title": "Service endpoints",
    "explanation": "A supported Storage service endpoint gives subnet identity and optimized backbone connectivity to the public service endpoint. Private endpoints instead use private IPs.",
    "tip": "Service endpoint = backbone + subnet identity.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoints-overview"
  },
  "508": {
    "title": "VM extension prerequisites",
    "explanation": "A deallocated VM cannot execute DSC configuration. Start the VM and check its agent and required connectivity.",
    "tip": "Running VM → healthy agent → extension.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/extensions/overview"
  },
  "509": {
    "title": "Container Apps environment networking",
    "explanation": "The default workload profiles environment requires a dedicated /27 or larger subnet, while legacy Consumption-only requires /23 or larger. Check actual environment and VNet properties.",
    "tip": "Workload profiles /27; legacy consumption-only /23.",
    "url": "https://learn.microsoft.com/en-us/azure/container-apps/vnet-custom"
  },
  "510": {
    "title": "Shared Bastion",
    "explanation": "Supported Azure Bastion SKUs can reach eligible VMs in directly peered VNets. One host can serve multiple peered networks if routing, permissions and capacity permit.",
    "tip": "One Bastion can serve directly peered VNets.",
    "url": "https://learn.microsoft.com/en-us/azure/bastion/bastion-overview"
  },
  "511": {
    "title": "Bastion client modes",
    "explanation": "Browser-based RDP/SSH and native client connectivity have different SKU requirements. Read the host SKU and native-client setting in the exhibit.",
    "tip": "Browser = HTTPS; native client = supported SKU + setting.",
    "url": "https://learn.microsoft.com/en-us/azure/bastion/connect-vm-native-client-windows"
  },
  "512": {
    "title": "Service endpoint policy",
    "explanation": "Storage endpoint policies filter allowed storage destinations for a subnet. The policy and VNet must meet regional constraints; inspect service type and resource IDs.",
    "tip": "Endpoint establishes path; policy restricts destination.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoint-policies-overview"
  },
  "513": {
    "title": "Desired State Configuration",
    "explanation": "DSC extension enforces declared guest configuration. Publishing configuration does not by itself install software on each scale set VM.",
    "tip": "Desired state must be applied, not merely published.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/extensions/dsc-overview"
  },
  "514": {
    "title": "ACI DNS label reuse",
    "explanation": "DNS name label reuse scope applies to eligible public container group DNS names. It can reduce risks of unintended name reuse; private networking is a separate mode.",
    "tip": "Public ACI DNS label → reuse scope.",
    "url": "https://learn.microsoft.com/en-us/azure/container-instances/container-instances-restart-policy"
  },
  "515": {
    "title": "Custom DNS resolution",
    "explanation": "Determine which resolver each VM uses, whether that resolver can see the private zone or forward requests, and what actual records exist. Peering alone does not guarantee resolution.",
    "tip": "Resolver → zone → record → connectivity.",
    "url": "https://learn.microsoft.com/en-us/azure/dns/private-dns-overview"
  },
  "516": {
    "title": "ARM dependencies",
    "explanation": "Build a dependency graph from the actual template: network before dependent NIC, NIC before VM, and any monitoring resources before their dependent configuration. Independent resources can deploy in parallel.",
    "tip": "Dependency graph, not arbitrary serial order.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/resource-dependency"
  },
  "517": {
    "title": "VMSS configuration",
    "explanation": "A DSC extension can apply configuration to the guest; a published archive alone cannot. Choose supported installation mechanisms for current workloads.",
    "tip": "DSC declares and applies state.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/extensions/dsc-overview"
  },
  "518": {
    "title": "Bastion and peering",
    "explanation": "A Bastion host can access eligible VMs in its VNet and directly peered VNets. Ordinary peering is nontransitive, so verify each direct connection.",
    "tip": "Direct peering matters; no automatic transitive path.",
    "url": "https://learn.microsoft.com/en-us/azure/bastion/bastion-overview"
  },
  "519": {
    "title": "VMSS software installation",
    "explanation": "A supported DSC extension or Custom Script Extension can provision software across scale set instances. Check model upgrade requirements for existing VMs.",
    "tip": "Put configuration in the scale set model.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/tutorial-install-apps-template"
  },
  "520": {
    "title": "VMware migration",
    "explanation": "Prepare target network, assess workloads and use a supported Azure Migrate or Site Recovery workflow as appropriate. Appliance registration and replication prerequisites differ.",
    "tip": "Assess → target network → replicate/test → migrate.",
    "url": "https://learn.microsoft.com/en-us/azure/migrate/migrate-services-overview"
  },
  "521": {
    "title": "Bastion subnet",
    "explanation": "For new dedicated hosts use AzureBastionSubnet /26 or larger. Select a SKU supporting the required peered VNet access and features.",
    "tip": "Dedicated Bastion = /26 minimum.",
    "url": "https://learn.microsoft.com/en-us/azure/bastion/configuration-settings"
  },
  "522": {
    "title": "Microsoft backbone",
    "explanation": "VNet peering routes eligible traffic between VNets on Microsoft's backbone, subject to security rules and routes. No internet gateway is needed solely for peering.",
    "tip": "Peering = private backbone connectivity.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview"
  },
  "523": {
    "title": "Peering CIDR",
    "explanation": "Ordinary full VNet peering requires nonoverlapping address spaces. Compare full CIDR ranges and verify the actual table.",
    "tip": "Overlap? no ordinary peering until resolved.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview"
  },
  "524": {
    "title": "ACI private networking",
    "explanation": "Private VNet deployment requires a supported container OS, SKU, region and delegated subnet. The Windows-container scenario has limitations; verify current platform support.",
    "tip": "ACI private mode → compatible Linux workload + delegated subnet.",
    "url": "https://learn.microsoft.com/en-us/azure/container-instances/container-instances-vnet"
  },
  "525": {
    "title": "Backup supported VMs",
    "explanation": "Azure VM backup supports eligible Windows and Linux VMs, subject to OS, disk and workload constraints. Check the support matrix and actual table before counting.",
    "tip": "Backup eligibility = OS + disk + supported VM configuration.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-support-matrix-iaas"
  },
  "526": {
    "title": "Retention schedule",
    "explanation": "Daily, weekly, monthly and yearly recovery points have distinct retention settings. Match each date to its scheduled retention rule in the exhibit.",
    "tip": "Schedule decides when; retention decides how long.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-vms-introduction"
  },
  "527": {
    "title": "Vault regional scope",
    "explanation": "Recovery Services vault selection for VM backups depends on supported subscription and regional requirements. A new region generally needs its own vault.",
    "tip": "VM region → matching vault.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-support-matrix-iaas"
  },
  "528": {
    "title": "Alert rule and action group count",
    "explanation": "Each alert rule monitors supported signals and scopes. Reuse one action group if notification actions are identical; evaluate metric and activity-log requirements separately.",
    "tip": "Rule = condition; action group = shared response.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-overview"
  },
  "529": {
    "title": "Role-based email notifications",
    "explanation": "Email Azure Resource Manager action types notify eligible users assigned to supported roles at the relevant scope, subject to current limitations. Service principals are not ordinary email recipients; check group support and exhibit.",
    "tip": "Email role action ≠ email every principal.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/action-groups"
  },
  "530": {
    "title": "Count recovery points",
    "explanation": "List daily points still retained, then weekly/monthly/yearly points not already counted. A recovery point satisfying two schedules is not two independent points.",
    "tip": "Count unique retained dates, not sum of overlapping labels.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-vms-introduction"
  },
  "531": {
    "title": "Application Insights instrumentation",
    "explanation": "Supported App Service runtimes can use automatic instrumentation; other apps may require an agent or SDK. Verify runtime and hosting configuration before choosing a code-free option.",
    "tip": "Supported auto-instrumentation first; SDK if needed.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/app/codeless-overview"
  },
  "532": {
    "title": "Restore existing VM disks",
    "explanation": "Replace existing restores backed-up disk contents to the selected point. Later file changes may be lost; VM-level configuration is distinct from disk contents.",
    "tip": "Restore rolls back data to recovery-point time.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-arm-restore-vms"
  },
  "533": {
    "title": "SSPR eligibility",
    "explanation": "Check whether the user is in SSPR scope, has enough eligible registered methods and meets admin-specific requirements. Read the actual policy and method exhibits.",
    "tip": "In scope + registered methods + required count.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-policy"
  },
  "534": {
    "title": "Device registration quota",
    "explanation": "The maximum devices per user setting limits eligible registered/joined devices. Check join authorization and existing devices separately.",
    "tip": "Quota reached → review device limit or retire unused devices.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/devices/device-management-azure-portal"
  },
  "535": {
    "title": "App Service backup retention",
    "explanation": "Custom backup settings determine schedule and retention; zero-day retention can mean indefinite retention in the applicable backup configuration. Count successful scheduled backups and check slot-specific settings.",
    "tip": "Backup frequency + retention + start date.",
    "url": "https://learn.microsoft.com/en-us/azure/app-service/manage-backup"
  },
  "536": {
    "title": "SSPR administrator policy",
    "explanation": "Administrator accounts have stronger reset requirements; security questions are not a supported admin reset method. Check available authentication methods and current policy.",
    "tip": "Admin SSPR needs stronger methods; no security questions.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-policy"
  },
  "537": {
    "title": "Tenant identity roles",
    "explanation": "User creation depends on roles in the target directory. Global Administrator is not the only supported user-management role; User Administrator can create ordinary users.",
    "tip": "Target tenant + appropriate directory role.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/permissions-reference"
  },
  "538": {
    "title": "Hybrid network latency",
    "explanation": "Use current Network Watcher Connection Monitor for recurring hybrid connectivity and latency testing. Legacy Network Performance Monitor is superseded.",
    "tip": "Continuous RTT → Connection Monitor.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/connection-monitor-overview"
  },
  "539": {
    "title": "Metric granularity and scaling",
    "explanation": "A chart aggregates samples over its displayed time grain, so a peak is not a precise count of raw incidents. Scale up increases resources per instance; scale out increases instance count.",
    "tip": "Time grain = aggregation; size up, count out.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/metrics/metrics-aggregation-explained"
  },
  "540": {
    "title": "File-level recovery",
    "explanation": "Choose File Recovery in the vault, select a recovery point, mount it using the supported script on a compatible clean machine, copy the files and unmount.",
    "tip": "Recovery point → mount → copy → unmount.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-restore-files-from-vm"
  },
  "541": {
    "title": "VM backup policy",
    "explanation": "Create or select a compatible Recovery Services vault and configure a policy with the required time zone, backup schedule and retention. Apply to VM.",
    "tip": "Vault + policy + protected VM.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-arm-vms-prepare"
  },
  "542": {
    "title": "Log search alert scope",
    "explanation": "For collected guest events, use a log search alert querying the Log Analytics data. Workspace-scoped and supported resource-centric alerts are both possible; choose scope and query appropriately.",
    "tip": "Guest event → logs → KQL alert; metric alert is different.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-create-log-alert-rule"
  },
  "543": {
    "title": "Cost recommendations",
    "explanation": "Azure Advisor provides recommendations including cost optimization; Cost Analysis explores actual and forecast spending. These are complementary.",
    "tip": "Advisor recommends; Cost Analysis measures spending.",
    "url": "https://learn.microsoft.com/en-us/azure/advisor/advisor-cost-recommendations"
  },
  "544": {
    "title": "HTTP errors in App Service",
    "explanation": "Web server logging records HTTP requests/status codes for supported hosting. Application logs or Application Insights exceptions can reveal underlying code failures; choose the needed evidence.",
    "tip": "HTTP status → web logs; code exception → application telemetry.",
    "url": "https://learn.microsoft.com/en-us/azure/app-service/troubleshoot-diagnostic-logs"
  },
  "545": {
    "title": "Availability tests",
    "explanation": "Application Insights supports availability monitoring. Historical multi-step classic web tests are not a modern deployment pattern; use current standard tests for single requests and custom availability telemetry for complex flows.",
    "tip": "Availability = synthetic request; complex flow = custom test telemetry.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/app/availability"
  },
  "546": {
    "title": "AzureActivity KQL",
    "explanation": "AzureActivity contains exported control-plane activity events. Use where to filter and project to select columns such as TimeGenerated, OperationNameValue and ResourceId; confirm the schema.",
    "tip": "where filters rows; project selects columns.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/azureactivity"
  },
  "547": {
    "title": "Restore with minimal downtime",
    "explanation": "Create a new VM or restore disks from the required retained recovery point while the old VM remains available, validate recovery and cut over safely. Instant snapshot expiry does not imply vault recovery-point expiry.",
    "tip": "Restore separately → validate → cutover.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-arm-restore-vms"
  },
  "548": {
    "title": "DCR sources and destinations",
    "explanation": "A DCR defines data sources, streams, transformations and destinations; associate it with supported machines. Supported destinations depend on data type and collection scenario.",
    "tip": "DCR = what to collect + where to send.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/data-collection/data-collection-rule-overview"
  },
  "549": {
    "title": "RBAC inheritance",
    "explanation": "Add role permissions applicable at the VM and ancestor scopes. A VM-scoped Owner cannot create unrelated VMs at resource-group scope; Contributor cannot normally assign roles.",
    "tip": "MG → subscription → RG → resource.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/scope-overview"
  },
  "550": {
    "title": "Custom role wildcards",
    "explanation": "Microsoft.Compute/virtualMachines/* covers matching VM management operations, not every related disk, NIC or resource-group operation. Check NotActions and actual assignment scope.",
    "tip": "Wildcard only covers its provider path.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/role-definitions"
  },
  "551": {
    "title": "Effective outbound NSG",
    "explanation": "Evaluate outbound traffic against source NIC/subnet rules and applicable destination controls. An NSG rule referencing a VM does not prove association count; inspect the exhibit.",
    "tip": "Direction + association + first matching rule.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
  },
  "552": {
    "title": "P2S topology updates",
    "explanation": "After peering changes, Windows P2S clients may need a new VPN configuration package. Confirm gateway transit and correct route propagation.",
    "tip": "New network topology → refresh client VPN profile.",
    "url": "https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-point-to-site-routing"
  },
  "553": {
    "title": "VM login vs resource management",
    "explanation": "Virtual Machine Contributor manages VMs but does not grant Entra guest login. VM User Login or Administrator Login grants supported guest access; inspect role scope for disk operations.",
    "tip": "Manage VM ≠ sign in to OS.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/compute"
  },
  "554": {
    "title": "Central activity monitoring",
    "explanation": "Export subscription Activity Logs to a central Log Analytics workspace for control-plane operations. Entra audit/sign-in logs require their own diagnostic settings.",
    "tip": "Azure Activity = resource operations; Entra logs = identity events.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/essentials/activity-log"
  },
  "555": {
    "title": "Individual disk backup",
    "explanation": "Use an Azure Backup vault for Azure Disk Backup (not a Recovery Services vault). Assign its managed identity Disk Backup Reader on source disk and Disk Snapshot Contributor on snapshot RG, then configure backup.",
    "tip": "Backup vault + policy + vault identity permissions.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-managed-disks"
  },
  "556": {
    "title": "Azure portal service tag",
    "explanation": "Use the appropriate supported service tag such as AzurePortal to match portal-related outbound traffic, subject to documented coverage and dependencies. Do not deny all internet traffic if other sites must remain reachable.",
    "tip": "Service tag = maintained destination IP ranges.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/service-tags-overview"
  },
  "557": {
    "title": "KQL search",
    "explanation": "search in (Event) can find a term in the Event table; exact error filtering can use EventType with the actual schema and equality operator. SQL and PowerShell syntax differ.",
    "tip": "search = broad term; where = precise filter.",
    "url": "https://learn.microsoft.com/en-us/azure/data-explorer/kusto/query/search-operator"
  },
  "558": {
    "title": "Application Insights Profiler",
    "explanation": "Profiler captures supported application performance traces and execution timing. Activity Log records control-plane events, not code execution profiles.",
    "tip": "Profiler = where code spends time.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/profiler/profiler-overview"
  },
  "559": {
    "title": "App Service backup storage",
    "explanation": "Choose a supported storage destination for custom App Service backup. Compare region, redundancy, tier, permissions and transfer cost in the actual table.",
    "tip": "Backup target: compatible storage + cost + connectivity.",
    "url": "https://learn.microsoft.com/en-us/azure/app-service/manage-backup"
  },
  "560": {
    "title": "Activity log operation alerts",
    "explanation": "Match the actual resource scope, operation name and alert condition for each user action. Tag updates and disk attachment can generate different operations depending on API path.",
    "tip": "Alert matches event operation + scope, not just user action label.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-create-activity-log-alert-rule"
  },
  "561": {
    "title": "Scale set DSC",
    "explanation": "The DSC extension applies guest configuration; publishing is packaging/staging. For modern provisioning evaluate supported script or configuration tools.",
    "tip": "Configuration applied on every intended instance.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/extensions/dsc-overview"
  },
  "562": {
    "title": "Service endpoint types",
    "explanation": "Service endpoints are configured by supported service type on subnets, not necessarily per storage account. Microsoft.Storage versus Microsoft.Storage.Global affects supported reach; check the identity service and actual requirements.",
    "tip": "Count endpoint service types, not individual accounts.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoints-overview"
  },
  "563": {
    "title": "Custom domain validation",
    "explanation": "For App Service ownership verification create the required asuid TXT record, using the proper relative hostname for a subdomain. CNAME/A records route traffic rather than providing the same verification.",
    "tip": "TXT proves ownership; CNAME/A routes requests.",
    "url": "https://learn.microsoft.com/en-us/azure/app-service/app-service-web-tutorial-custom-domain"
  },
  "564": {
    "title": "Network traffic analytics",
    "explanation": "For new deployments enable VNet flow logs and supported Traffic Analytics. New NSG flow log creation stopped June 30, 2025; existing NSG logs retire September 30, 2027.",
    "tip": "VNet flow logs → storage → Traffic Analytics.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/vnet-flow-logs-overview"
  },
  "565": {
    "title": "Alert processing rules",
    "explanation": "A suppression rule can suppress action-group notifications within its configured scope and schedule without deleting or preventing the underlying alert record.",
    "tip": "Alert still exists; notifications may be suppressed.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-processing-rules"
  },
  "566": {
    "title": "Object replication",
    "explanation": "Replicate eligible block blobs asynchronously between specified accounts/containers. Enable versioning on both accounts and change feed on source; unlike GRS, choose supported destination account/region.",
    "tip": "Object replication = chosen source/destination; GRS = built-in geo copy.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/object-replication-overview"
  },
  "567": {
    "title": "Windows event collection",
    "explanation": "Use Azure Monitor Agent with DCRs to collect the required Windows event channels and route to supported destinations. Security event collection may have specific Sentinel configuration.",
    "tip": "AMA collects; DCR selects; workspace stores.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/vm/data-collection"
  },
  "568": {
    "title": "Alert action group",
    "explanation": "An action group can invoke supported actions such as Logic Apps, functions, automation runbooks or webhooks when an alert fires. Configure a suitable trigger for VM stop events.",
    "tip": "Alert detects; action group executes response.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/action-groups"
  },
  "569": {
    "title": "Network Insights",
    "explanation": "Network Insights provides visual topology and supported network health/metrics views. Log Analytics queries underlying logs but is not itself the same topology dashboard.",
    "tip": "Topology + network metrics → Network Insights.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/network-insights-overview"
  },
  "570": {
    "title": "Connectivity troubleshooting",
    "explanation": "IP flow verify evaluates whether a specified packet matches allow/deny rules. Connection troubleshoot tests end-to-end reachability and can identify network issues; effective rules also aid diagnosis.",
    "tip": "Rule-level test vs end-to-end test.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/network-watcher-overview"
  },
  "571": {
    "title": "Alert rule components",
    "explanation": "An alert rule specifies monitored scope, signal and condition; an action group defines optional notification or automation response. Alerts may exist without an action group.",
    "tip": "Scope + signal/condition → action group.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-overview"
  },
  "572": {
    "title": "Alert user state",
    "explanation": "New, Acknowledged and Closed describe user-managed alert state; monitor condition Fired/Resolved is separate and driven by signal evaluation. Check allowed transitions in the current portal.",
    "tip": "User state ≠ monitor condition.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-overview"
  },
  "573": {
    "title": "Backup retention dates",
    "explanation": "For each date identify whether the point qualifies for daily, monthly or yearly retention according to the policy. Longer schedules retain selected points longer.",
    "tip": "Daily/weekly/monthly/yearly are retention categories.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-vms-introduction"
  },
  "574": {
    "title": "Backup policy compatibility",
    "explanation": "Check each VM, policy type, vault region and subscription. Standard and Enhanced policies have different supported capabilities and schedules.",
    "tip": "Compatible workload + vault + policy type.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-vms-enhanced-policy"
  },
  "575": {
    "title": "Azure Monitor Private Link",
    "explanation": "AMPLS groups supported Azure Monitor resources behind a private endpoint. Configure private DNS, access modes and resource network settings to prevent unwanted public paths.",
    "tip": "AMPLS → private endpoint → DNS → access modes.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/logs/private-link-security"
  },
  "576": {
    "title": "Blob vs file backup vault",
    "explanation": "Azure Blob Backup uses Backup vault for supported protection; Azure Files backup uses Recovery Services vault. Check operational versus vaulted protection and supported tiers.",
    "tip": "Blob/Disk → Backup vault; Azure Files/VM → Recovery Services vault.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-overview"
  },
  "577": {
    "title": "Stream Analytics backlog",
    "explanation": "Backlogged Input Events measures input waiting to be processed. Late and out-of-order metrics describe ordering policy behavior, not the same backlog.",
    "tip": "Backlog = waiting; output = processed results.",
    "url": "https://learn.microsoft.com/en-us/azure/stream-analytics/stream-analytics-monitoring"
  },
  "578": {
    "title": "Queryable diagnostics",
    "explanation": "Send supported SQL diagnostic logs to a Log Analytics workspace for KQL analysis. Storage is useful for archiving; Event Hubs for streaming to other systems.",
    "tip": "Query = workspace; archive = storage; stream = Event Hubs.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/essentials/diagnostic-settings"
  },
  "579": {
    "title": "Windows event XPath",
    "explanation": "Use an XPath expression in the Windows Event Logs DCR data source to filter System events by EventID before ingestion. Use KQL after data arrives.",
    "tip": "XPath before ingestion; KQL after ingestion.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/vm/data-collection-windows-events"
  },
  "580": {
    "title": "Hybrid Connection Monitor",
    "explanation": "For on-premises monitoring sources, onboard supported servers with Azure Arc Connected Machine agent and configure Azure Monitor Agent as required. Distinguish source instrumentation from an agentless destination.",
    "tip": "Arc onboarding → AMA → Connection Monitor source.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/connection-monitor-connected-machine-agent"
  },
  "581": {
    "title": "Traffic Analytics current setup",
    "explanation": "Use VNet flow logs targeting eligible VNet, subnet or NIC resources and enable Traffic Analytics. Historical NSG flow-log setup is not available for new logs.",
    "tip": "Flow logs collect traffic metadata; analytics processes it.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/vnet-flow-logs-manage"
  },
  "582": {
    "title": "Guest logs vs diagnostic settings",
    "explanation": "Guest OS logs need Azure Monitor Agent with a DCR and destination workspace; resource diagnostic settings route supported platform/resource logs. Read what logs the scenario requires.",
    "tip": "Guest = AMA/DCR; platform = diagnostic settings.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/vm/data-collection"
  },
  "583": {
    "title": "Storage service endpoint policy",
    "explanation": "Evaluate service endpoints, attached policy allowlist, storage firewall and actual storage destination ID. A service endpoint alone does not authorize every account.",
    "tip": "Endpoint + policy + firewall + data permission.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoint-policies-overview"
  },
  "584": {
    "title": "Traffic Analytics prerequisites",
    "explanation": "Flow-log data requires supported storage and Traffic Analytics needs a compatible Log Analytics workspace. A manually created generic DCR is not the replacement for the raw flow-log storage account.",
    "tip": "Storage holds raw flow logs; workspace holds analytics.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/traffic-analytics"
  },
  "585": {
    "title": "Alert email notifications",
    "explanation": "Create an action group with the intended email recipients and attach it to the alert rule. Test notifications and ensure recipients can receive them.",
    "tip": "One reusable action group can notify multiple people.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/action-groups"
  },
  "586": {
    "title": "Device join controls",
    "explanation": "Configure the authorized join-user scope and current Conditional Access or supported device registration MFA settings according to the case requirements. Read the actual user group and device policy.",
    "tip": "Who can join + authentication requirement.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/devices/device-management-azure-portal"
  },
  "587": {
    "title": "Classic Service Administrator retirement",
    "explanation": "Classic Service Administrator and Co-Administrator roles retired August 31, 2024. Use scoped Azure RBAC for resource management and configure Service Health alerts with action groups for outage emails.",
    "tip": "Modern RBAC for access; Service Health for outages.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/classic-administrators"
  },
  "588": {
    "title": "Vault and policy count",
    "explanation": "Map workloads by actual region and supported vault type, then group those with compatible backup schedules and retention into policies. Do not count solely by resource group.",
    "tip": "Vault by workload/region; policy by schedule/retention.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-support-matrix-iaas"
  },
  "589": {
    "title": "VM alert setup",
    "explanation": "For guest log alerts create a workspace, configure AMA and DCR to collect the needed events, then create a log search alert and action group. Platform metrics follow a different path.",
    "tip": "Workspace → collect → KQL condition → alert.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/vm/data-collection"
  },
  "590": {
    "title": "Policy initiative permissions",
    "explanation": "Resource Policy Contributor can manage applicable policy definitions and assignments at its scope. Owner and other roles have different permissions; check case study requirements and required remediation identities.",
    "tip": "Policy Contributor manages policy; assignment scope controls reach.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/management-and-governance"
  },
  "591": {
    "title": "Azure Files identity auth",
    "explanation": "Configure a supported SMB identity source such as AD DS, Entra Domain Services or Entra Kerberos as applicable, then share-level permissions and file ACLs. Blob HNS and SAS do not establish SMB identity login.",
    "tip": "SMB identity → share permissions → ACL.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-active-directory-overview"
  },
  "592": {
    "title": "VM backup after migration",
    "explanation": "For supported Azure VM workloads create/select a compatible Recovery Services vault, define policy and enable protection. Recovery plan is a Site Recovery orchestration feature.",
    "tip": "Backup vault selection precedes protection policy assignment.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-arm-vms-prepare"
  },
  "593": {
    "title": "Storage Explorer file transfer",
    "explanation": "Storage Explorer provides graphical transfer and management of supported storage data. AzCopy is command-line alternative; mapping SMB shares requires a compatible file service and authentication.",
    "tip": "Explorer GUI; AzCopy CLI.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-explorer"
  },
  "594": {
    "title": "Managed vs unmanaged disks",
    "explanation": "Page blobs historically hosted unmanaged VHDs. Azure unmanaged disks retired September 30, 2025; use managed disks for current VM deployments. Check case study data types separately.",
    "tip": "Current VM storage = managed disks; blob files = separate workload.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/disks-migrate-unmanaged-managed"
  },
  "595": {
    "title": "Account service compatibility",
    "explanation": "Use a storage account kind supporting the required blob container and file share, tiers, performance and redundancy. Premium account kinds may specialize in one service.",
    "tip": "GPv2 general purpose; premium specialized.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-account-overview"
  },
  "596": {
    "title": "Replication account requirements",
    "explanation": "For object replication choose eligible accounts and containers, enable required versioning and source change feed, and configure the destination policy. Read the case study's region and account types.",
    "tip": "Both versioning + source change feed + policy.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/object-replication-overview"
  },
  "597": {
    "title": "Flow log storage retention",
    "explanation": "Choose compatible storage in the required region for raw flow logs and supported retention. Current new deployments use VNet flow logs; verify actual storage kind and region in case study.",
    "tip": "Flow-log storage region + supported account + retention.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/vnet-flow-logs-overview"
  },
  "598": {
    "title": "IP flow verify",
    "explanation": "Use Network Watcher IP flow verify to determine whether an example inbound/outbound flow is permitted and which security rule applies. It does not guarantee remote app availability.",
    "tip": "Flow tuple → allow/deny + rule name.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/ip-flow-verify-overview"
  },
  "599": {
    "title": "VNet connectivity",
    "explanation": "Peer eligible nonoverlapping VNets for direct private communication. NSG alone does not create a path; a UDR alone does not establish connectivity between unrelated VNets.",
    "tip": "Peering creates path; NSG permits traffic.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview"
  },
  "600": {
    "title": "Hybrid VPN case study",
    "explanation": "For S2S connectivity configure Azure VPN gateway, local network gateway and connection with compatible remote device and IP ranges. Evaluate case-specific topology, gateway SKU and routing requirements.",
    "tip": "Azure gateway + local gateway + connection.",
    "url": "https://learn.microsoft.com/en-us/azure/vpn-gateway/tutorial-site-to-site-portal"
  }
});
