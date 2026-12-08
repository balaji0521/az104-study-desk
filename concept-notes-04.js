/* Original technical concept revision notes; not an independently verified answer key. */
window.az104ConceptNotes=Object.assign(window.az104ConceptNotes||{}, {
  "301": {
    "title": "Effective NSG rules",
    "explanation": "Check inbound source, destination, protocol and priority. DNS normally uses port 53 TCP/UDP; HTTP uses TCP 80. Evaluate the actual exhibit for each source.",
    "tip": "Lowest matching priority wins; DNS 53, HTTP 80.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
  },
  "302": {
    "title": "Availability zones",
    "explanation": "Distribute three replicas across three availability zones to tolerate losing one zone, assuming the application supports redundancy.",
    "tip": "Three zones minus one = two replicas.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/availability"
  },
  "303": {
    "title": "Template deployment parameters",
    "explanation": "Resource group is the deployment target. OS, username and VM size are configurable only if the template exposes suitable parameters or is edited.",
    "tip": "Scope selects destination; parameters select configuration.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/parameters"
  },
  "304": {
    "title": "Vertical scaling",
    "explanation": "Resize the VM to a larger supported SKU for an application that cannot run multiple active instances. Account for restart and quota.",
    "tip": "One instance needs more CPU → scale up.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/resize-vm"
  },
  "305": {
    "title": "VM provisioning",
    "explanation": "VM extensions can configure software on scale set instances. DSC is an older configuration approach; Custom Script Extension can run an installation script.",
    "tip": "Extension = configure after deployment.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/tutorial-install-apps-template"
  },
  "306": {
    "title": "AKS address ranges",
    "explanation": "Pod CIDR identifies pod addresses; service CIDR identifies Kubernetes virtual service addresses. Check the network plugin and actual profile for allocation behavior.",
    "tip": "Pod = workload IP; service = virtual endpoint.",
    "url": "https://learn.microsoft.com/en-us/azure/aks/concepts-network"
  },
  "307": {
    "title": "Autoscale timing",
    "explanation": "Trace the threshold evaluation window, cooldown, scale action and min/max values. Do not assume continuous CPU load triggers a new instance every minute.",
    "tip": "Threshold duration → action → cooldown → reevaluate.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/autoscale/autoscale-overview"
  },
  "308": {
    "title": "Temporary disks",
    "explanation": "Redeploy can discard temporary local disk data. A Windows VM with a temporary disk commonly mounts it as D:, but not all sizes have one.",
    "tip": "Temporary disk is disposable; managed OS/data disks persist.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/redeploy-to-new-node"
  },
  "309": {
    "title": "VHD preparation",
    "explanation": "Azure VM disk upload requires a supported VHD format and disk layout. Convert VHDX to a fixed-size VHD as appropriate and prepare the guest OS.",
    "tip": "VHDX → compatible fixed VHD before upload.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/windows/prepare-for-upload-vhd-image"
  },
  "310": {
    "title": "Scale set upgrade policy",
    "explanation": "Uniform scale set model changes and OS image updates follow configured upgrade modes and batch policies. Inspect the actual settings rather than assuming every resize updates all instances simultaneously.",
    "tip": "Model change ≠ instant update of every instance.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-upgrade-policy"
  },
  "311": {
    "title": "Original ARM deployment",
    "explanation": "Inspect resource-group deployment history for the actual template used. Resource export generates a template from present configuration.",
    "tip": "RG → Deployments → original template.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deployment-history"
  },
  "312": {
    "title": "Slot rollback",
    "explanation": "After a production swap, swapping back can quickly restore the previous application version if the old slot remains intact. Check database compatibility and sticky settings.",
    "tip": "Deploy → swap → problem? swap back.",
    "url": "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
  },
  "313": {
    "title": "Backup file recovery",
    "explanation": "VM-level recovery and file-level recovery have different supported destinations. Mount a recovery point on a compatible clean machine, or restore VM/disks through the vault.",
    "tip": "Files = mount; full VM = restore VM/disks.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-restore-files-from-vm"
  },
  "314": {
    "title": "Backup precheck",
    "explanation": "An outdated VM agent can cause a warning because backup extensions depend on guest-agent health. Check the actual precheck details before remediation.",
    "tip": "Backup warning → inspect agent + configuration.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-arm-vms-prepare"
  },
  "315": {
    "title": "Host migration",
    "explanation": "Redeploy moves the VM to another Azure host; a resource-group or subscription move changes management scope only.",
    "tip": "Redeploy = host; move = scope.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/redeploy-to-new-node"
  },
  "316": {
    "title": "Availability set domains",
    "explanation": "Use the supported maximum fault domains for the region and up to 20 update domains for an availability set when maximizing distribution.",
    "tip": "FD hardware; UD maintenance; FD typically 2–3, UD up to 20.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/availability-set-overview"
  },
  "317": {
    "title": "Windows event alert",
    "explanation": "Collect System events using Azure Monitor Agent and a DCR. Query the workspace for errors over the desired window, then configure a log alert.",
    "tip": "AMA → DCR → logs → threshold.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/vm/data-collection"
  },
  "318": {
    "title": "Scale set autoscale",
    "explanation": "Calculate instance changes using the configured duration and cooldown, bounded by minimum and maximum capacity. Read both scale-in and scale-out rules.",
    "tip": "Current count ± step, limited by min/max.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/autoscale/autoscale-overview"
  },
  "319": {
    "title": "App Service regional placement",
    "explanation": "Linux and Windows App Service plans can exist in the same region separately. Check SKU and regional availability; an existing Windows plan does not exclude Linux plans.",
    "tip": "OS fixed per plan, not per region.",
    "url": "https://learn.microsoft.com/en-us/azure/app-service/overview-hosting-plans"
  },
  "320": {
    "title": "Declarative configuration",
    "explanation": "DSC describes desired machine state; Custom Script Extension runs a script. Choose the supported installation mechanism provided in the scenario.",
    "tip": "DSC = desired state; script = commands.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/extensions/dsc-overview"
  },
  "321": {
    "title": "Resource-group deployment",
    "explanation": "Use New-AzResourceGroupDeployment for a template targeting an existing resource group. Subscription-scope deployment uses New-AzDeployment.",
    "tip": "RG target → ResourceGroupDeployment.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deploy-powershell"
  },
  "322": {
    "title": "Deploy YAML to AKS",
    "explanation": "The az aks commands manage the cluster and credentials. kubectl apply sends workload manifests to the Kubernetes API.",
    "tip": "az aks = cluster; kubectl apply = workload.",
    "url": "https://learn.microsoft.com/en-us/azure/aks/learn/quick-kubernetes-deploy-cli"
  },
  "323": {
    "title": "Retired monitoring agent",
    "explanation": "The Microsoft Monitoring Agent is retired. Use Azure Monitor Agent and DCRs for current Windows event collection instead of memorizing historical agent installation choices.",
    "tip": "MMA → AMA + DCR.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/agents/azure-monitor-agent-overview"
  },
  "324": {
    "title": "Log search alerts",
    "explanation": "Collect guest logs first, then create a log search alert with the appropriate query, evaluation window and threshold. An action group controls notification.",
    "tip": "Collect → query → alert → notify.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-overview"
  },
  "325": {
    "title": "MARS recovery",
    "explanation": "For a backup created with the MARS agent, install the agent on a compatible recovery server and use the supported alternate-server recovery workflow and required credentials.",
    "tip": "MARS backup → MARS restore workflow.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-restore-windows-server"
  },
  "326": {
    "title": "ARM loops",
    "explanation": "A copy loop creates repeated property entries such as data disks. copyIndex gives the current zero-based iteration, subject to any offset.",
    "tip": "copy = repeat; copyIndex = iteration number.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/copy-properties"
  },
  "327": {
    "title": "NIC regional constraint",
    "explanation": "A VM, its NIC and connected VNet must meet same-region and subscription requirements. NIC and VM resource groups need not match.",
    "tip": "Same region matters; same RG not mandatory.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-network-interface-vm"
  },
  "328": {
    "title": "NIC placement",
    "explanation": "A NIC in another region cannot attach directly to the VM. Use the actual compute and VNet locations, not just resource-group metadata.",
    "tip": "Cross-region NIC attachment is not supported.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-network-interface-vm"
  },
  "329": {
    "title": "NIC resource group",
    "explanation": "NICs can be in a different resource group from the VM when the supported region, subscription and network requirements are met.",
    "tip": "RG is organization; region determines attachment.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-network-interface-vm"
  },
  "330": {
    "title": "Subscription-level ARM",
    "explanation": "Creating resource groups is a subscription-scope operation. Deploy the parent template at subscription scope and target nested modules to resource groups.",
    "tip": "Create RG → subscription deployment.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deploy-to-subscription"
  },
  "331": {
    "title": "App Service custom backup",
    "explanation": "Custom backups use supported Azure Storage destinations. Partial backups use a _backup.filter file containing excluded paths; check plan support and backup type.",
    "tip": "Custom backup → storage; exclude → _backup.filter.",
    "url": "https://learn.microsoft.com/en-us/azure/app-service/manage-backup"
  },
  "332": {
    "title": "Custom Script Extension",
    "explanation": "Declare the extension in the VMSS model so new instances install the application. Publishing a DSC configuration by itself does not run it.",
    "tip": "Script + extension = installed app.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/extensions/custom-script-windows"
  },
  "333": {
    "title": "AD domain join extension",
    "explanation": "A Windows VM extension can join an AD DS domain using supported domain settings, DNS reachability and credentials held in protected settings. This differs from Entra join.",
    "tip": "AD DS join → DNS + domain connectivity + credentials.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/extensions/overview"
  },
  "334": {
    "title": "Proximity placement group",
    "explanation": "PPGs constrain compute placement for low latency. Use the actual VMSS and PPG region and supported zone configuration, not the RG location alone.",
    "tip": "PPG = nearby physical compute.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/proximity-placement-groups"
  },
  "335": {
    "title": "AKS Windows nodes",
    "explanation": "Windows node pools require supported AKS networking and a Linux system node pool. Check current Azure CNI mode and node-pool prerequisites instead of relying on old portal labels.",
    "tip": "Linux system pool + compatible Windows user pool.",
    "url": "https://learn.microsoft.com/en-us/azure/aks/windows-container-cli"
  },
  "336": {
    "title": "AKS upgrade surge",
    "explanation": "Set max surge on the node pool to allow temporary extra nodes during rolling upgrades. Verify available IPs and compute quota; extra nodes incur temporary cost.",
    "tip": "max-surge = temporary upgrade capacity.",
    "url": "https://learn.microsoft.com/en-us/azure/aks/upgrade-cluster"
  },
  "337": {
    "title": "ARM nested deployments",
    "explanation": "Trace subscription scope, nested resource-group scope, copy count and explicit location expressions separately. A deployment record is not the same as an application resource.",
    "tip": "Count loop resources; follow each location expression.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deploy-to-subscription"
  },
  "338": {
    "title": "Script execution",
    "explanation": "Custom Script Extension downloads and executes a supported provisioning script. Deployment Center is for app deployment; publishing a configuration is not execution.",
    "tip": "Install software on VMs → Custom Script Extension.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/extensions/custom-script-windows"
  },
  "339": {
    "title": "ARM complete mode",
    "explanation": "Historically complete mode removes eligible resources absent from a resource-group template, not necessarily all before deployment. Microsoft recommends deployment stacks for managed deletions; complete mode is being deprecated.",
    "tip": "Incremental keeps extras; stacks manage intentional deletion.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deployment-modes"
  },
  "340": {
    "title": "App Service autoscale",
    "explanation": "Trace metric evaluation period, scaling action and capacity limits from the exhibit. Scaling out adds instances; scaling up changes the plan tier or instance size.",
    "tip": "Scale out = count; scale up = size/tier.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/autoscale/autoscale-overview"
  },
  "341": {
    "title": "ACI container groups",
    "explanation": "A multi-container group shares lifecycle, networking and resources. Windows ACI groups support only a single container; check OS compatibility for grouped images.",
    "tip": "Multi-container ACI → Linux.",
    "url": "https://learn.microsoft.com/en-us/azure/container-instances/container-instances-container-groups"
  },
  "342": {
    "title": "Repeatable VM setup",
    "explanation": "VMSS extension configuration is applied to eligible new instances. Existing instances may need a model upgrade depending on upgrade policy.",
    "tip": "Put software setup in scale set model.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/tutorial-install-apps-template"
  },
  "343": {
    "title": "Azure Firewall IP",
    "explanation": "For a conventional public Azure Firewall deployment use supported Standard static public IPv4 addresses. Check region, SKU and actual IP properties in the exhibit.",
    "tip": "Firewall frontend → compatible static Standard public IP.",
    "url": "https://learn.microsoft.com/en-us/azure/firewall/firewall-faq"
  },
  "344": {
    "title": "ARM resource references",
    "explanation": "resourceId constructs an Azure resource identifier used to reference a NIC or other resource. reference retrieves runtime properties; dependsOn controls deployment order.",
    "tip": "resourceId = identity; reference = properties.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/template-functions-resource"
  },
  "345": {
    "title": "Custom domain and autoscale",
    "explanation": "Choose a plan that supports both the required instance count and metric-based autoscale. Domain ownership is verified with the required DNS record, typically TXT; DNS routing is separate.",
    "tip": "TXT proves ownership; plan tier enables scaling.",
    "url": "https://learn.microsoft.com/en-us/azure/app-service/app-service-web-tutorial-custom-domain"
  },
  "346": {
    "title": "Compute Gallery image compatibility",
    "explanation": "Match image definition OS type, OS state, Hyper-V generation and supported source properties. Image version replication controls target regions; inspect the exhibit rather than assuming gallery region equals every image region.",
    "tip": "Definition describes; version contains and replicates image.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/shared-image-galleries"
  },
  "347": {
    "title": "Minimum App Service plans",
    "explanation": "Group compatible apps by OS and region, then verify runtime and tier requirements. Multiple apps can share an App Service plan.",
    "tip": "Same OS + region + compatible tier → shared plan.",
    "url": "https://learn.microsoft.com/en-us/azure/app-service/overview-hosting-plans"
  },
  "348": {
    "title": "Deployment location",
    "explanation": "Subscription deployment location stores deployment metadata. Resource locations come from the template expressions, including any nested resource groups.",
    "tip": "Metadata location ≠ resource location.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deploy-to-subscription"
  },
  "349": {
    "title": "Scale-out timing",
    "explanation": "Calculate actions from the specified metric window and cooldown, stopping at the maximum instance count. Actual autoscale may vary with evaluation cadence and changing average utilization.",
    "tip": "Max count is a ceiling, not guaranteed timing.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/autoscale/autoscale-overview"
  },
  "350": {
    "title": "Container platform compatibility",
    "explanation": "ACI, Container Apps and App Service have different OS/image and hosting requirements. Inspect the image architecture and OS rather than assuming every service runs Windows containers.",
    "tip": "Choose hosting by image OS + workload + scaling needs.",
    "url": "https://learn.microsoft.com/en-us/azure/container-apps/overview"
  },
  "351": {
    "title": "App Service certificate import",
    "explanation": "A Key Vault certificate import requires permissions for the App Service resource provider or applicable supported identity and a compatible certificate. This is distinct from app-managed identity secret references.",
    "tip": "Certificate import permissions ≠ ordinary app secret access.",
    "url": "https://learn.microsoft.com/en-us/azure/app-service/configure-ssl-certificate"
  },
  "352": {
    "title": "ARM dependency graph",
    "explanation": "A VM needs its NIC before creation. The NIC can depend on network, public IP or NSG resources; transitive dependencies follow that graph.",
    "tip": "VNet/IP/NSG → NIC → VM.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/resource-dependency"
  },
  "353": {
    "title": "Deployment command scope",
    "explanation": "New-AzSubscriptionDeployment is an alias for New-AzDeployment. Choose the deployment cmdlet matching the template's target scope.",
    "tip": "Subscription template → subscription deployment.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deploy-to-subscription"
  },
  "354": {
    "title": "Bicep resource placement",
    "explanation": "A storage resource location determines its physical region, while scope and the deployment target determine its resource group. Read File1 before choosing which property needs changing.",
    "tip": "location = region; scope = management destination.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deploy-to-resource-group"
  },
  "355": {
    "title": "Resource locks and loops",
    "explanation": "copyIndex starts at zero unless offset. CanNotDelete permits writes but blocks management deletion; ReadOnly blocks applicable writes. Evaluate each target's locks.",
    "tip": "Delete lock ≠ read-only lock; index starts at 0.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources"
  },
  "356": {
    "title": "Low-latency placement",
    "explanation": "PPG selection depends on compute region and supported placement constraints. A PPG is not an availability zone or a load balancer.",
    "tip": "PPG optimizes physical closeness, not HA by itself.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/proximity-placement-groups"
  },
  "357": {
    "title": "App Service networking",
    "explanation": "VNet integration controls outbound app connectivity into a VNet, including reachable peers. It does not itself make inbound access private; use private endpoint or access restrictions for inbound requirements.",
    "tip": "Integration = outbound; private endpoint = inbound.",
    "url": "https://learn.microsoft.com/en-us/azure/app-service/overview-vnet-integration"
  },
  "358": {
    "title": "VM backup vault region",
    "explanation": "Match actual VM region and supported vault subscription requirements. A VM's resource group location does not determine backup eligibility.",
    "tip": "Vault region must match VM region.",
    "url": "https://learn.microsoft.com/en-us/azure/backup/backup-support-matrix-iaas"
  },
  "359": {
    "title": "ACR admin account",
    "explanation": "When enabled, the registry admin account uses the registry name as username with generated passwords. Prefer Entra identities and narrowly scoped permissions in normal deployments.",
    "tip": "Admin username = registry name; production → identity.",
    "url": "https://learn.microsoft.com/en-us/azure/container-registry/container-registry-authentication"
  },
  "360": {
    "title": "Container image signing",
    "explanation": "Docker Content Trust is the historical feature and retires March 31, 2028. For modern signing use Notation/Notary Project with supported keys; signing and enforcement are distinct.",
    "tip": "Sign artifact → verify signature; migrate DCT to Notation.",
    "url": "https://learn.microsoft.com/en-us/azure/container-registry/container-registry-content-trust-deprecation"
  },
  "361": {
    "title": "ACR tier features",
    "explanation": "ACR Tasks automate container builds; private endpoints require Premium. Verify actual registry SKUs in the table.",
    "tip": "Private Link and geo-replication → Premium.",
    "url": "https://learn.microsoft.com/en-us/azure/container-registry/container-registry-skus"
  },
  "362": {
    "title": "Install software at provisioning",
    "explanation": "Custom Script Extension is suitable for running an installation script on Windows scale set instances. The image or script must be available to the VM.",
    "tip": "VMSS + provisioning script = consistent instances.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/extensions/custom-script-windows"
  },
  "363": {
    "title": "ACI CPU resources",
    "explanation": "Resource requests determine allocated capacity; limits cap consumption and must not be below requests. Removing limits can permit sharing but does not guarantee isolation; inspect both containers' settings.",
    "tip": "Request = reserved capacity; limit = ceiling.",
    "url": "https://learn.microsoft.com/en-us/azure/container-instances/container-instances-container-groups"
  },
  "364": {
    "title": "Container autoscaling",
    "explanation": "Container Apps supports event-driven replica scaling and App Service supports eligible scale-out methods. ACI does not provide equivalent native automatic horizontal scaling for standalone groups.",
    "tip": "Container Apps/App Service scale; ACI runs groups.",
    "url": "https://learn.microsoft.com/en-us/azure/container-apps/scale-app"
  },
  "365": {
    "title": "Push image to ACR",
    "explanation": "Create the registry, authenticate, tag the local image with the registry login server, then push using Docker. ACR Tasks can alternatively build and push.",
    "tip": "Create → login → tag → push.",
    "url": "https://learn.microsoft.com/en-us/azure/container-registry/container-registry-get-started-docker-cli"
  },
  "366": {
    "title": "Registry pull permissions",
    "explanation": "The identity actually pulling the image needs appropriate registry/repository permissions. AcrPull is used in legacy RBAC registry mode; ABAC-enabled registries use applicable repository roles.",
    "tip": "Grant pull to actual workload identity.",
    "url": "https://learn.microsoft.com/en-us/azure/container-registry/container-registry-authentication"
  },
  "367": {
    "title": "Dedicated data endpoints",
    "explanation": "Dedicated ACR data endpoints control network access to image layer transfers. They do not supply authentication or correct an unrelated image name problem.",
    "tip": "Network path and authorization both required.",
    "url": "https://learn.microsoft.com/en-us/azure/container-registry/container-registry-dedicated-data-endpoints"
  },
  "368": {
    "title": "Private registry connectivity",
    "explanation": "A private endpoint needs correct DNS, routing and an authorized pull identity. Creating one alone cannot fix every image deployment error.",
    "tip": "Private endpoint + DNS + route + credentials.",
    "url": "https://learn.microsoft.com/en-us/azure/container-registry/container-registry-private-link"
  },
  "369": {
    "title": "Metric autoscaling",
    "explanation": "Rules-based Azure Monitor autoscale can use CPU thresholds on a supported App Service plan. Automatic HTTP scaling is a separate feature.",
    "tip": "CPU threshold → rules-based autoscale.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/autoscale/autoscale-overview"
  },
  "370": {
    "title": "TLS certificate eligibility",
    "explanation": "Read the case study hostname and certificate table. A suitable certificate must cover the intended hostname, be valid and satisfy App Service import requirements.",
    "tip": "Hostname coverage + validity + supported certificate format.",
    "url": "https://learn.microsoft.com/en-us/azure/app-service/configure-ssl-certificate"
  },
  "371": {
    "title": "VM subscription moves",
    "explanation": "Moving a VM to another subscription changes management and billing scope, not its physical host by itself.",
    "tip": "Subscription move ≠ redeploy.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/redeploy-to-new-node"
  },
  "372": {
    "title": "Redeploy and reapply",
    "explanation": "Redeploy restarts the VM on a new host and can lose temporary disk contents. Reapply instead reapplies the VM's state/model without the same host-migration guarantee.",
    "tip": "Redeploy = new host; reapply = model.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/redeploy-to-new-node"
  },
  "373": {
    "title": "Patching vs host move",
    "explanation": "One-time update applies guest OS updates. It is not a host relocation command; redeploy is the appropriate operation for that intent.",
    "tip": "Update = patches; redeploy = host.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/redeploy-to-new-node"
  },
  "374": {
    "title": "KEK disk encryption",
    "explanation": "Historical ADE uses guest volume encryption and a Key Vault key encryption key to wrap the encryption secret. Check actual key type and access in the case study; ADE is scheduled to retire in 2028.",
    "tip": "KEK wraps the encryption key; learn encryption at host too.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/windows/disk-encryption-overview"
  },
  "375": {
    "title": "Load balancing and WAF",
    "explanation": "Internal Load Balancer distributes private TCP/UDP traffic; Application Gateway with WAF inspects HTTP(S) requests for attacks such as SQL injection.",
    "tip": "L4 private traffic → ILB; HTTP attacks → WAF.",
    "url": "https://learn.microsoft.com/en-us/azure/application-gateway/overview"
  },
  "376": {
    "title": "Virtual WAN topology",
    "explanation": "One Virtual WAN can connect multiple regional hubs and branches. Current Azure supports multiple hubs in the same region; the PDF's one-hub restriction and reversed WAN/hub explanation are outdated. Exact hub count depends on latency and location requirements.",
    "tip": "WAN = umbrella; hub = regional transit.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-wan/virtual-wan-faq"
  },
  "377": {
    "title": "NIC and NSG minimum",
    "explanation": "One NIC per VM can support a private IP and associated public IP. One subnet NSG can enforce identical rules on all five VMs.",
    "tip": "Five VMs → five NICs; common rules → one NSG.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
  },
  "378": {
    "title": "Inbound NAT frontend",
    "explanation": "Two VMs cannot share the same frontend IP/protocol/port mapping to different targets. Use distinct frontend ports or IPs as required. For private administration prefer Bastion.",
    "tip": "NAT mapping must be unique per frontend endpoint.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/inbound-nat-rules"
  },
  "379": {
    "title": "Private DNS auto-registration",
    "explanation": "A private DNS zone linked with auto-registration creates VM A records for supported primary private IP addresses. Public IPs and public DNS zones are different.",
    "tip": "Private zone + registration link → private A records.",
    "url": "https://learn.microsoft.com/en-us/azure/dns/private-dns-autoregistration"
  },
  "380": {
    "title": "Traffic Analytics modernization",
    "explanation": "For new deployments use VNet flow logs with Traffic Analytics and a supported Log Analytics workspace. New NSG flow logs have been blocked since June 30, 2025; Basic Load Balancer is retired.",
    "tip": "Flow logs collect; workspace queries.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/vnet-flow-logs-overview"
  },
  "381": {
    "title": "Peering address spaces",
    "explanation": "Ordinary full-VNet peering requires nonoverlapping address spaces. Compare CIDR ranges mathematically, not by comparing the first octet alone.",
    "tip": "CIDR overlap blocks ordinary VNet peering.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview"
  },
  "382": {
    "title": "NVA high availability",
    "explanation": "Standard internal Load Balancer supports HA ports for applicable NVA designs. Health probes, floating IP and routing must match the actual appliance topology and services.",
    "tip": "NVA active-active → supported HA ports + health probe + routing.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-ha-ports-overview"
  },
  "383": {
    "title": "P2S VPN route update",
    "explanation": "Windows VPN clients may require a regenerated client configuration after peering topology changes. Verify gateway transit and routes are also configured.",
    "tip": "Topology changed → refresh VPN client configuration.",
    "url": "https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-point-to-site-routing"
  },
  "384": {
    "title": "DNS zone links",
    "explanation": "Only private DNS zones use VNet links and supported VM auto-registration. Read which VNet is linked and whether registration is enabled.",
    "tip": "Public DNS = internet; private DNS = linked VNet.",
    "url": "https://learn.microsoft.com/en-us/azure/dns/private-dns-overview"
  },
  "385": {
    "title": "NSG scope and location",
    "explanation": "NSG associations must satisfy same-region and subscription constraints. Resource-group names do not determine actual network location.",
    "tip": "Match NSG region and network region.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
  },
  "386": {
    "title": "Peered VNet resize",
    "explanation": "Current Azure allows supported address-space resizing without deleting existing peering. Add a nonoverlapping range and sync each remote peering to propagate changes.",
    "tip": "Resize address space → sync peers, not delete/recreate.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/update-virtual-network-peering-address-space"
  },
  "387": {
    "title": "Resource moves",
    "explanation": "Moving supported resources across resource groups does not change physical region. NIC/public IP dependencies and regional/SKU compatibility still apply; inspect the actual resource table.",
    "tip": "Move RG = change scope, not location.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/move-support-resources"
  },
  "388": {
    "title": "Web app private database",
    "explanation": "App Service VNet integration allows outbound traffic to reachable private database endpoints. Ensure DNS, routes, NSGs and database access are correct.",
    "tip": "Web app → VNet integration → private database.",
    "url": "https://learn.microsoft.com/en-us/azure/app-service/overview-vnet-integration"
  },
  "389": {
    "title": "VM extension prerequisites",
    "explanation": "A guest extension needs a running supported VM with a functioning agent and required connectivity. A deallocated VM cannot execute the configuration script.",
    "tip": "Start VM → healthy agent → extension.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/extensions/overview"
  },
  "390": {
    "title": "Client affinity",
    "explanation": "Azure Load Balancer source IP affinity uses client IP (or IP and protocol) for distribution. It is not a guarantee of application sessions across failover or backend changes.",
    "tip": "Client IP persistence = affinity, not application state.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/distribution-mode-concepts"
  },
  "391": {
    "title": "Multiple NSG layers",
    "explanation": "Inbound traffic must pass subnet and NIC NSGs when both exist. Removing one leaves the other as the controlling layer; avoid exposing RDP broadly in real systems.",
    "tip": "Subnet allow AND NIC allow if both attached.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
  },
  "392": {
    "title": "RDP rules",
    "explanation": "RDP uses TCP 3389 by default. A permitted rule at one layer cannot override an applicable deny at another; check guest firewall and network reachability.",
    "tip": "Both NSG layers must permit RDP.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
  },
  "393": {
    "title": "NSG priority",
    "explanation": "Within each NSG lower numeric priority is evaluated first. Allow the needed traffic before matching deny rules and evaluate both scopes independently.",
    "tip": "Priority 100 wins over 200 if both match.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
  },
  "394": {
    "title": "VNet address planning",
    "explanation": "New subnets must fit inside a VNet address range and not overlap existing subnets. Azure reserves five IPv4 addresses per subnet. Inspect the actual CIDR exhibit.",
    "tip": "Usable IPv4 addresses = 2^(32-prefix) − 5.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-faq"
  },
  "395": {
    "title": "Shared NSG rule design",
    "explanation": "A single NSG can contain source/destination-specific rules and be associated with multiple eligible subnets. Default VNet allow may need explicit higher-priority restrictions.",
    "tip": "One NSG can hold many precise rules.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
  },
  "396": {
    "title": "Policy deny effect",
    "explanation": "A deny policy blocks applicable new resource creation even when RBAC allows it. Resolve the VM resource-type restriction through an authorized policy change or exemption.",
    "tip": "RBAC says who; Policy says what is allowed.",
    "url": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-deny"
  },
  "397": {
    "title": "DNS zone migration",
    "explanation": "Azure CLI can import a supported DNS zone file into Azure DNS. Validate records, TTL and delegation before switching authoritative nameservers.",
    "tip": "Export zone → CLI import → validate → delegate.",
    "url": "https://learn.microsoft.com/en-us/azure/dns/dns-import-export"
  },
  "398": {
    "title": "NAT to one VM",
    "explanation": "An inbound NAT rule forwards a frontend endpoint to a specific backend VM/instance. Load-balancing rules distribute traffic among eligible instances.",
    "tip": "One target → NAT; many targets → load balancing.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/inbound-nat-rules"
  },
  "399": {
    "title": "Load Balancer SKU",
    "explanation": "Basic Load Balancer retired September 30, 2025. Study Standard Load Balancer backend pools, frontend subnet placement and security requirements; historical Basic limitations are not current deployment guidance.",
    "tip": "Basic retired → Standard for new deployments.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/skus"
  },
  "400": {
    "title": "Private DNS registration",
    "explanation": "Virtual network links apply to private DNS zones, with auto-registration optional. A VNet can be linked to multiple private zones but has limits on registration links; Windows DNS suffix alone does not establish registration.",
    "tip": "Link enables resolution; registration link creates records.",
    "url": "https://learn.microsoft.com/en-us/azure/dns/private-dns-virtual-network-links"
  }
});
