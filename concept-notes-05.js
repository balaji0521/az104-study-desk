/* Original technical concept revision notes; not an independently verified answer key. */
window.az104ConceptNotes=Object.assign(window.az104ConceptNotes||{}, {
  "401": {
    "title": "Site-to-site VPN",
    "explanation": "Create GatewaySubnet, an Azure VPN gateway and a local network gateway describing the on-premises device and prefixes, then connect them. Configure the remote device to match.",
    "tip": "Subnet → VPN gateway + local gateway → connection.",
    "url": "https://learn.microsoft.com/en-us/azure/vpn-gateway/tutorial-site-to-site-portal"
  },
  "402": {
    "title": "Shared outbound NSG",
    "explanation": "A subnet NSG applies its rules to eligible traffic for all connected VMs. To block browsing on HTTP, match outbound destination TCP 80; verify the rule and its actual association.",
    "tip": "Outbound web filter = destination port 80 at the right scope.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
  },
  "403": {
    "title": "Cross-tenant networking",
    "explanation": "VNet peering supports different Entra tenants with appropriate permissions and compatible address spaces. A VNet-to-VNet VPN is another option, requiring gateways. The source's gateway recommendation is not a universal cross-tenant prerequisite.",
    "tip": "Different tenant does not automatically mean VPN required.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/create-peering-different-subscriptions"
  },
  "404": {
    "title": "Zonal VM deployment",
    "explanation": "Select a supported availability zone and compatible VM size, image and managed disks. Unmanaged VM disks are legacy; check the actual disk and availability settings in the exhibit.",
    "tip": "Zone + supported SKU + managed disk.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/availability"
  },
  "405": {
    "title": "Flexible scale set membership",
    "explanation": "Flexible orchestration allows individual VM management. Check VMSS region, supported VM properties and current membership constraints; a resource group's metadata location is not the VM's location.",
    "tip": "Flexible = individual VMs; compute region matters.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-orchestration-modes"
  },
  "406": {
    "title": "Peering is nontransitive",
    "explanation": "A VNet peered with two other VNets does not automatically provide spoke-to-spoke connectivity. Additional peering or an explicitly configured forwarding/routing solution is needed.",
    "tip": "A↔B and A↔C does not imply B↔C.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview"
  },
  "407": {
    "title": "Certificate VPN authentication",
    "explanation": "A certificate-authenticated P2S client needs a valid client certificate chaining to the trusted root uploaded to Azure. Changing Entra authentication policies does not supply that certificate.",
    "tip": "Certificate VPN → trusted client certificate.",
    "url": "https://learn.microsoft.com/en-us/azure/vpn-gateway/point-to-site-certificate-gateway-rm"
  },
  "408": {
    "title": "Device join vs VPN certificate",
    "explanation": "Joining a device to Entra ID does not satisfy a VPN configured for certificate authentication. Provision its valid client certificate and VPN profile.",
    "tip": "Entra join ≠ client certificate.",
    "url": "https://learn.microsoft.com/en-us/azure/vpn-gateway/point-to-site-certificate-gateway-rm"
  },
  "409": {
    "title": "Resource lock vs policy",
    "explanation": "A management lock protects resources against certain writes or deletion. It does not automatically generate NSG traffic rules. Policy can enforce configuration through suitable effects.",
    "tip": "Lock protects; policy enforces configuration.",
    "url": "https://learn.microsoft.com/en-us/azure/governance/policy/overview"
  },
  "410": {
    "title": "RDP troubleshooting order",
    "explanation": "Check that the VM is running, then verify network path, effective NSGs, guest firewall and RDP service. Read the exhibit before changing rules.",
    "tip": "Power → path → rules → guest service.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/troubleshooting/troubleshoot-rdp-connection"
  },
  "411": {
    "title": "Custom DNS reachability",
    "explanation": "Clients using a custom DNS server in another VNet need a working network path such as peering and permitted DNS traffic. Service endpoints do not connect arbitrary VMs across VNets.",
    "tip": "DNS setting + reachable server + port 53.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-name-resolution-for-vms-and-role-instances"
  },
  "412": {
    "title": "Network Watcher security diagnosis",
    "explanation": "IP flow verify identifies whether an example flow is allowed or denied by security rules. Match the direction, IPs, ports and actual output in each exhibit.",
    "tip": "IP flow verify = which security rule matched.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/ip-flow-verify-overview"
  },
  "413": {
    "title": "Internet vs VPN traffic",
    "explanation": "An NSG can distinguish allowed private source ranges from unwanted internet traffic. Check actual routing and source ranges; removing a public IP is a different control.",
    "tip": "Filter by source and destination at the subnet/NIC.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
  },
  "414": {
    "title": "Application security groups",
    "explanation": "Add the VM NIC's relevant IP configuration to an ASG, then reference the ASG in NSG rules. ASG membership alone does not block or allow traffic.",
    "tip": "ASG groups workloads; NSG enforces rules.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/application-security-groups"
  },
  "415": {
    "title": "ExpressRoute VPN backup",
    "explanation": "ExpressRoute and route-based S2S VPN can coexist in supported configurations. Use a compatible VPN gateway, local network gateway and connection; design BGP and routing for failover.",
    "tip": "ExpressRoute primary + VPN backup + routing.",
    "url": "https://learn.microsoft.com/en-us/azure/expressroute/expressroute-howto-coexist-resource-manager"
  },
  "416": {
    "title": "Peering status",
    "explanation": "Connected peering must be configured on both sides. If a peer was deleted on one side, repair or recreate the appropriate links. Inspect the exact states in the graphic.",
    "tip": "Initiated ≠ connected; disconnected needs repair.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-manage-peering"
  },
  "417": {
    "title": "Load balancer health",
    "explanation": "A load-balancing rule directs traffic to healthy eligible backends using its frontend, backend pool and probe. Basic SKU retired; modern deployments use Standard or other supported SKUs.",
    "tip": "Frontend → rule → healthy backend.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/skus"
  },
  "418": {
    "title": "Standard load balancer security",
    "explanation": "Standard Load Balancer is secure by default; configure NSGs to permit the intended traffic and probes. A public IP is not required on every backend VM, and static private IP is not a universal prerequisite.",
    "tip": "Public frontend ≠ public IP on backend; allow NSG traffic.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-overview"
  },
  "419": {
    "title": "NIC location",
    "explanation": "Create a NIC in the same supported region and subscription as its VNet and intended VM. The resource-group location is not the placement restriction.",
    "tip": "NIC follows VNet region.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-network-interface"
  },
  "420": {
    "title": "Public DNS delegation",
    "explanation": "To publish an Azure public DNS zone, set the domain registrar's name servers to the Azure authoritative nameservers. An OS DNS suffix does not delegate a public domain.",
    "tip": "Registrar NS → Azure public DNS.",
    "url": "https://learn.microsoft.com/en-us/azure/dns/dns-delegate-domain-azure-dns"
  },
  "421": {
    "title": "Network Watcher tools",
    "explanation": "IP flow verify evaluates security rules; Connection troubleshoot tests reachability to a destination; Connection Monitor performs ongoing tests.",
    "tip": "Rule = IP flow; one test = troubleshoot; trend = monitor.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/network-watcher-overview"
  },
  "422": {
    "title": "DNS server precedence",
    "explanation": "A NIC-level DNS configuration overrides the VNet default. Evaluate each actual NIC setting and VNet setting, and renew DHCP or restart as required after changes.",
    "tip": "NIC DNS overrides VNet DNS.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-name-resolution-for-vms-and-role-instances"
  },
  "423": {
    "title": "Resource move validation",
    "explanation": "Use the move support matrix and check dependencies, source/destination locks, permissions and subscription constraints. Moving resources does not change their region.",
    "tip": "Move = scope change; validate both ends.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/move-support-resources"
  },
  "424": {
    "title": "Load balancer SKU compatibility",
    "explanation": "Do not combine Basic public IPs with a Standard Load Balancer configuration. Basic public IP and Basic Load Balancer have retired; inspect backend compatibility instead.",
    "tip": "Standard LB → compatible Standard IP or no instance public IP.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/skus"
  },
  "425": {
    "title": "Backend membership prerequisites",
    "explanation": "Stopping a VM does not inherently fix a backend membership mismatch. Check compatible SKU, network membership and IP configuration for both instances.",
    "tip": "Stopped state does not fix network incompatibility.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/backend-pool-management"
  },
  "426": {
    "title": "Backend public IPs",
    "explanation": "Standard internal load balancing does not require public IPs on all backend VMs. If public IPs are attached, ensure compatible configurations; removing obsolete Basic IPs may also resolve historical mismatches.",
    "tip": "Internal LB uses private frontend and eligible backends.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/backend-pool-management"
  },
  "427": {
    "title": "P2S client certificate",
    "explanation": "A client certificate with its private key and proper trust chain enables certificate-based authentication. For real deployments issue a separate certificate per device so revocation can be independent.",
    "tip": "Trusted root in Azure; individual client certificate on device.",
    "url": "https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-certificates-point-to-site"
  },
  "428": {
    "title": "HTTPS NSG priority",
    "explanation": "Allow TCP destination 443 using a higher-priority matching rule than the applicable deny. Confirm source scope, both NSG layers and application TLS listener.",
    "tip": "HTTPS 443; smaller priority number wins.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
  },
  "429": {
    "title": "Resource provider vs policy",
    "explanation": "Unregistering a resource provider is not an NSG rule enforcement strategy. Use Azure Policy with a supported rule effect for the desired configuration.",
    "tip": "Provider enables resource type; policy governs it.",
    "url": "https://learn.microsoft.com/en-us/azure/governance/policy/overview"
  },
  "430": {
    "title": "CIDR comparisons",
    "explanation": "For each connection compare full IP ranges, gateway or peering requirements and permissions. Cross-subscription/tenant connectivity can be supported; region alone does not prevent peering.",
    "tip": "Compare actual CIDR start and end, not names.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview"
  },
  "431": {
    "title": "NSG custom priorities",
    "explanation": "Custom NSG rule priorities range from 100 to 4096. A deny from the required client would not help permit HTTPS; inspect applicable allow rules and probe health.",
    "tip": "Custom priority 100–4096; allow required flow.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
  },
  "432": {
    "title": "Existing higher-priority allow",
    "explanation": "Deleting a lower-priority deny does not change a flow already matched by an earlier allow. If the app is unreachable, also check backend probes and other NSG layers.",
    "tip": "First matching rule wins; troubleshoot beyond it.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-troubleshoot"
  },
  "433": {
    "title": "Effective security rules",
    "explanation": "If an existing allow already matches first, changing its priority may not resolve connectivity. Check both NSGs, health probe, application listener and guest firewall.",
    "tip": "Effective allow ≠ guaranteed working application.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/ip-flow-verify-overview"
  },
  "434": {
    "title": "Azure Policy rule coverage",
    "explanation": "A built-in policy must actually implement the required behavior. If no matching policy exists, design a custom definition with appropriate effect, assignment and remediation considerations.",
    "tip": "Policy effect and exact rule matter, not built-in label.",
    "url": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/definition-structure-basics"
  },
  "435": {
    "title": "AKS flat networking",
    "explanation": "Traditional Azure CNI flat networking exposes pod IPs within routable network space, subject to routes and policies. Azure CNI Overlay uses separate pod CIDRs and is not equivalent for direct external pod-IP access.",
    "tip": "Direct pod IP routing → compatible flat networking, not overlay by default.",
    "url": "https://learn.microsoft.com/en-us/azure/aks/concepts-network-cni-overview"
  },
  "436": {
    "title": "Remove incompatible public IP",
    "explanation": "An internal Standard LB can use eligible backends without instance public IPs. Remove an incompatible public IP configuration if it causes the historical SKU mismatch.",
    "tip": "No public IP is valid for internal backends.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/backend-pool-management"
  },
  "437": {
    "title": "Enforcing NSG configuration",
    "explanation": "A custom Azure Policy can audit, deny or use supported deployment/remediation effects to enforce an NSG configuration. Assignment alone does not imply automatic modification unless the effect and permissions support it.",
    "tip": "Audit detects; deny blocks; deploy/modify can remediate.",
    "url": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-basics"
  },
  "438": {
    "title": "RTT measurement",
    "explanation": "Connection Monitor runs recurring connectivity tests and reports metrics including round-trip time. Packet capture examines individual packets rather than providing the same ongoing test dashboard.",
    "tip": "RTT trend → Connection Monitor.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/connection-monitor-overview"
  },
  "439": {
    "title": "Basic vs Standard backend",
    "explanation": "Basic Load Balancer historically restricted backend membership to one availability set or scale set. It retired in 2025; use current Standard backend pool requirements.",
    "tip": "Old Basic restriction is not the modern Standard rule.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/skus"
  },
  "440": {
    "title": "Active-active VPN",
    "explanation": "A supported active-active Azure VPN gateway uses two gateway instances and two public IPs; represent two on-premises devices with appropriate local network gateways and connections. Failover time depends on routing and configuration.",
    "tip": "Two Azure instances + two remote devices = redundant paths.",
    "url": "https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-highlyavailable"
  },
  "441": {
    "title": "Reverse DNS",
    "explanation": "Reverse lookup maps an IP to a PTR name. Azure-provided private DNS may return a name under internal.cloudapp.net; custom DNS settings can change the result.",
    "tip": "A = name→IPv4; PTR = IP→name.",
    "url": "https://learn.microsoft.com/en-us/azure/dns/dns-reverse-dns-overview"
  },
  "442": {
    "title": "Load balancer probe vs user traffic",
    "explanation": "The AzureLoadBalancer service tag identifies probe traffic, not all user connections forwarded through the load balancer. Allow the actual client flow as well as required probes.",
    "tip": "Probe source ≠ user source.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-custom-probe-overview"
  },
  "443": {
    "title": "Policy-based vs route-based VPN",
    "explanation": "P2S requires a supported route-based VPN gateway. A policy-based gateway generally must be replaced through a supported migration path; resetting it does not change its type.",
    "tip": "P2S → route-based gateway.",
    "url": "https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpn-gateway-settings"
  },
  "444": {
    "title": "Private DNS registration links",
    "explanation": "Auto-registration occurs for supported VMs in VNets with registration-enabled links. Other linked VNets may resolve records without registering them; multiple VNets can register into one zone.",
    "tip": "Resolution link reads; registration link creates VM records.",
    "url": "https://learn.microsoft.com/en-us/azure/dns/private-dns-virtual-network-links"
  },
  "445": {
    "title": "DNS links and registration limits",
    "explanation": "A VNet can resolve multiple linked private zones but can have only one registration-enabled private zone link. Evaluate each link in the table independently.",
    "tip": "Many resolution zones; one auto-registration zone per VNet.",
    "url": "https://learn.microsoft.com/en-us/azure/dns/private-dns-virtual-network-links"
  },
  "446": {
    "title": "Bastion subnet sizing",
    "explanation": "For a new dedicated Azure Bastion deployment, use AzureBastionSubnet with /26 or larger address space. The old /27 answer reflects earlier requirements.",
    "tip": "AzureBastionSubnet + /26 minimum for new dedicated host.",
    "url": "https://learn.microsoft.com/en-us/azure/bastion/configuration-settings"
  },
  "447": {
    "title": "Packet capture",
    "explanation": "Network Watcher packet capture records selected packet traffic for a configured duration and size, using the necessary VM extension and storage/file destination. Apply filters to the target flow.",
    "tip": "Inspect packets → packet capture.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/packet-capture-overview"
  },
  "448": {
    "title": "Connection Monitor distinction",
    "explanation": "Connection Monitor sends active tests and reports reachability/latency. It does not capture every application packet between VMs.",
    "tip": "Synthetic connectivity tests ≠ packet capture.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/connection-monitor-overview"
  },
  "449": {
    "title": "PerfMon vs packet inspection",
    "explanation": "Performance counters show system or network statistics, not complete packet contents. Use a suitable packet capture when packet-level evidence is required.",
    "tip": "Counters = quantities; capture = packets.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/packet-capture-overview"
  },
  "450": {
    "title": "HTTPS load balancing setup",
    "explanation": "Configure a suitable frontend, eligible backend pool, health probe and TCP 443 load-balancing rule. Removing backend public IPs is not universally required; check actual SKU compatibility and security requirements.",
    "tip": "Frontend + pool + probe → rule.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/components"
  },
  "451": {
    "title": "Network metrics vs packets",
    "explanation": "Network In/Out metrics aggregate data volume and cannot identify every packet or payload. Use filtered packet capture for detailed traffic inspection.",
    "tip": "Bytes transferred ≠ packet contents.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/packet-capture-overview"
  },
  "452": {
    "title": "Invalid NSG priority",
    "explanation": "64999 is outside the custom NSG priority range. Denying the required source is not an appropriate fix for HTTPS reachability. Check health and effective rules.",
    "tip": "100–4096 custom priorities; test the intended flow.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
  },
  "453": {
    "title": "Virtual WAN deployment",
    "explanation": "Create the Virtual WAN and virtual hub with supported VPN gateway, define branch VPN sites, then connect sites to the hub and configure branch devices.",
    "tip": "WAN → hub/gateway → sites → connections.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-wan/virtual-wan-site-to-site-portal"
  },
  "454": {
    "title": "Custom DNS and private zones",
    "explanation": "A custom DNS resolver needs a suitable forwarding path to resolve Azure private DNS zones. Peering alone does not make a linked zone visible to every resolver.",
    "tip": "Custom DNS → configured forwarder/resolver → linked zone.",
    "url": "https://learn.microsoft.com/en-us/azure/dns/private-resolver-architecture"
  },
  "455": {
    "title": "Nonoverlapping address ranges",
    "explanation": "Ordinary full-VNet peering requires nonoverlapping address spaces. Modify a conflicting range before peering; verify subnet and existing workload dependencies.",
    "tip": "Overlap? resolve CIDR first.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview"
  },
  "456": {
    "title": "DNS record types",
    "explanation": "A records map a name to an IPv4 address; CNAME aliases another name; TXT carries text. Trace the actual records and network path before deciding which names reach VM2.",
    "tip": "A → IP; CNAME → name; TXT → text.",
    "url": "https://learn.microsoft.com/en-us/azure/dns/dns-zones-records"
  },
  "457": {
    "title": "Least privilege ICMP",
    "explanation": "Ping uses ICMP, not TCP/UDP ports. Match the exact VM source/destination and correct direction, ensure earlier priority than conflicting denies, and verify both NSGs and guest firewall.",
    "tip": "Ping = ICMP + narrow IP scope.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
  },
  "458": {
    "title": "VPN client prerequisites",
    "explanation": "Starting the IPsec Policy Agent service alone cannot provide the certificate required by a certificate-authenticated P2S profile.",
    "tip": "VPN profile + trusted client certificate.",
    "url": "https://learn.microsoft.com/en-us/azure/vpn-gateway/point-to-site-certificate-gateway-rm"
  },
  "459": {
    "title": "Session affinity",
    "explanation": "Client IP and protocol persistence uses a two- or three-tuple affinity rather than default five-tuple hashing. It does not guarantee continuity if the backend becomes unhealthy or membership changes.",
    "tip": "Stickiness = source IP, optionally protocol.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/distribution-mode-concepts"
  },
  "460": {
    "title": "Standard frontend IP",
    "explanation": "Use a public IP SKU compatible with Standard Load Balancer. Basic public IP is retired; compare the actual Standard IP properties and supported regional/tier options.",
    "tip": "Match Standard LB to supported Standard public IP.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/skus"
  },
  "461": {
    "title": "AKS network policy",
    "explanation": "Calico supports the historical Linux kubenet network-policy scenario. Kubenet retires March 31, 2028; plan modern CNI networking and supported policy enforcement.",
    "tip": "NetworkPolicy filters pod traffic; CNI connects pods.",
    "url": "https://learn.microsoft.com/en-us/azure/aks/use-network-policies"
  },
  "462": {
    "title": "Route through an NVA",
    "explanation": "Use a route matching the intended destination prefixes and Virtual appliance next hop with the NVA private IP. Enable forwarding and account for gateway-subnet routing restrictions and symmetric return paths.",
    "tip": "Destination CIDR → Virtual appliance → NVA private IP.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview"
  },
  "463": {
    "title": "Load balancer persistence",
    "explanation": "Client IP and protocol is a supported affinity mode for eligible connections; floating IP changes address mapping, not client stickiness.",
    "tip": "Affinity ≠ floating IP.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/distribution-mode-concepts"
  },
  "464": {
    "title": "Subnet and NIC NSGs",
    "explanation": "Inbound traffic must pass both applicable NSGs. A NIC allow does not override a subnet deny, and a guest firewall allow does not override an Azure deny. Evaluate each VM independently.",
    "tip": "Subnet AND NIC AND guest firewall.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
  },
  "465": {
    "title": "Load-balancing rule components",
    "explanation": "A rule uses a frontend configuration, backend pool and normally health probe. If frontend already exists, create the missing pool and probe; inbound NAT is separate.",
    "tip": "Pool + probe + frontend = rule inputs.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/components"
  },
  "466": {
    "title": "Zone-resilient VPN gateway",
    "explanation": "Choose a compatible zone-redundant gateway SKU and supported Standard public IP configuration. VMs being zonal does not itself require the gateway to share their zone.",
    "tip": "Gateway resilience = gateway SKU + compatible IP.",
    "url": "https://learn.microsoft.com/en-us/azure/vpn-gateway/about-zone-redundant-vnet-gateways"
  },
  "467": {
    "title": "DNS resolution path",
    "explanation": "For each VM determine whether it uses Azure-provided or custom DNS. A VNet link alone does not configure a custom DNS server to resolve a private zone.",
    "tip": "Resolver used → zone visibility → record.",
    "url": "https://learn.microsoft.com/en-us/azure/dns/private-dns-overview"
  },
  "468": {
    "title": "IAM vs auto-registration",
    "explanation": "Assigning Owner on a DNS zone does not automatically create VM DNS records. Private-zone registration requires a supported registration-enabled VNet link.",
    "tip": "IAM grants management; registration creates DNS records.",
    "url": "https://learn.microsoft.com/en-us/azure/dns/private-dns-autoregistration"
  },
  "469": {
    "title": "ExpressRoute gateway selection",
    "explanation": "Choose the gateway SKU using current throughput, zone redundancy, FastPath support and cost requirements. The historical ErGw3AZ choice should be evaluated against the offered SKUs, including newer options where relevant.",
    "tip": "Bandwidth + zones + FastPath → SKU.",
    "url": "https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-virtual-network-gateways"
  },
  "470": {
    "title": "Effective NSG evaluation",
    "explanation": "The source explanation suggests a rule closer to the destination overrides another NSG. This is misleading: both subnet and NIC NSGs must allow a new flow when both apply.",
    "tip": "No cross-NSG override; both must allow.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
  },
  "471": {
    "title": "IP forwarding",
    "explanation": "Enable NIC IP forwarding for an NVA that receives or sends packets for other IPs, configure forwarding in the guest and add routes. Inspect longest-prefix matches and return paths.",
    "tip": "UDR directs; IP forwarding lets appliance forward.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-network-interface"
  },
  "472": {
    "title": "App Service and on-premises SMB",
    "explanation": "A VPN gateway provides a network path only; App Service also needs integration and compatible application/platform support. Microsoft documents sandbox restrictions on SMB port 445 for on-premises/public resources; VPN alone is not sufficient.",
    "tip": "Connectivity ≠ protocol support; check port 445 restriction.",
    "url": "https://learn.microsoft.com/en-us/azure/app-service/networking-features"
  },
  "473": {
    "title": "VMSS application installation",
    "explanation": "Place a supported Custom Script Extension in the scale set model to install NGINX on provisioned instances. Publishing DSC source alone is not execution.",
    "tip": "Scale set model + script = repeatable install.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/tutorial-install-apps-template"
  },
  "474": {
    "title": "Storage service endpoint",
    "explanation": "A Storage service endpoint extends subnet identity and uses an optimized Microsoft backbone path to supported service public endpoints. Private Endpoint instead assigns a private IP.",
    "tip": "Service endpoint = public service IP + subnet identity.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoints-overview"
  },
  "475": {
    "title": "Route-based VPN protocols",
    "explanation": "Azure route-based S2S VPN commonly uses IPsec/IKEv2; supported IKE versions depend on gateway and configuration. PPTP and L2TP are not the expected Azure S2S options.",
    "tip": "Route-based S2S → IPsec/IKE, commonly IKEv2.",
    "url": "https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpn-gateway-settings"
  },
  "476": {
    "title": "Site Recovery network mapping",
    "explanation": "Test failover uses the selected test VNet and applicable configured subnet mapping or fallback behavior. Check actual source and target subnet names, network settings and available IPs.",
    "tip": "Test VNet + subnet mapping → recovery NIC.",
    "url": "https://learn.microsoft.com/en-us/azure/site-recovery/azure-to-azure-network-mapping"
  },
  "477": {
    "title": "Client IP affinity",
    "explanation": "Configure Client IP persistence when eligible requests from the same source should map consistently to a healthy backend. Shared NAT IPs and backend changes affect distribution.",
    "tip": "Source IP → affinity; not guaranteed app session storage.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/distribution-mode-concepts"
  },
  "478": {
    "title": "DSC extension",
    "explanation": "The historical DSC extension applies a compiled configuration to a VM. Publishing alone stages the configuration. For modern provisioning, consider supported Custom Script or Machine Configuration as appropriate.",
    "tip": "Publish stages; extension applies.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/extensions/dsc-overview"
  },
  "479": {
    "title": "Affinity vs timeout",
    "explanation": "Client IP persistence influences backend selection. Idle timeout only controls inactive connection lifetime; it does not establish client-to-server affinity.",
    "tip": "Persistence chooses backend; timeout closes idle flows.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/distribution-mode-concepts"
  },
  "480": {
    "title": "Bastion NSG ports",
    "explanation": "Browser-to-Bastion uses HTTPS 443; Bastion-to-target VM uses SSH 22 or RDP 3389. For a target VM NSG, allow the relevant management port from AzureBastionSubnet, not generic HTTPS 443.",
    "tip": "Browser→Bastion:443; Bastion→VM:22/3389.",
    "url": "https://learn.microsoft.com/en-us/azure/bastion/bastion-nsg"
  },
  "481": {
    "title": "Domain controller DNS in Azure",
    "explanation": "Assign stable private IP allocation through Azure NIC configuration, keep guest networking compatible with Azure DHCP and configure VNet/custom DNS to the reachable domain controller. Check reserved IPs in the exhibit.",
    "tip": "Stable NIC IP + custom DNS → AD name resolution.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-name-resolution-for-vms-and-role-instances"
  },
  "482": {
    "title": "Persistence vs probes",
    "explanation": "A health probe determines eligible healthy backends, not which backend a visitor is consistently assigned. Client IP affinity controls distribution mode.",
    "tip": "Probe = health; persistence = stickiness.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/distribution-mode-concepts"
  },
  "483": {
    "title": "Azure Firewall placement",
    "explanation": "Deploy a VNet-based firewall into a supported VNet in the intended region with AzureFirewallSubnet and compatible configuration. Resource group location is metadata; inspect actual VNet locations and eligibility.",
    "tip": "Firewall region + dedicated subnet; RG name irrelevant.",
    "url": "https://learn.microsoft.com/en-us/azure/firewall/firewall-faq"
  },
  "484": {
    "title": "Connection Monitor design",
    "explanation": "A connection monitor can contain multiple test groups, endpoints and test configurations. Monitor region/source requirements determine minimum resource count, not simply the number of cloud versus on-premises networks.",
    "tip": "One monitor can contain many tests; check source regions.",
    "url": "https://learn.microsoft.com/en-us/azure/network-watcher/connection-monitor-overview"
  },
  "485": {
    "title": "ARM expression interpretation",
    "explanation": "Read variable and parameter expressions, resource type, deployment scope and location in the actual ARM exhibit. A literal string is not automatically evaluated as a variable reference.",
    "tip": "Literal text ≠ expression [variables('name')].",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/template-syntax"
  },
  "486": {
    "title": "Storage routing preference",
    "explanation": "Storage routing preference controls use of Microsoft's global network versus internet routing for supported endpoints. Microsoft network routing aims to enter the backbone near the client; this is distinct from Traffic Manager DNS routing.",
    "tip": "Storage routing preference = network path.",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/network-routing-preference"
  },
  "487": {
    "title": "Block one VM's RDP traffic",
    "explanation": "Match VM1 as source and VM2 as destination with TCP destination 3389 in the appropriate outbound or inbound NSG. The source port is usually ephemeral.",
    "tip": "RDP server port is destination 3389.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
  },
  "488": {
    "title": "Firewall outbound route",
    "explanation": "Create a route table with an appropriate default or specific route to the Azure Firewall private IP as Virtual appliance next hop, and associate it with the workload subnet. Configure firewall policy too.",
    "tip": "UDR → firewall private IP → firewall rules.",
    "url": "https://learn.microsoft.com/en-us/azure/firewall/tutorial-firewall-deploy-portal"
  },
  "489": {
    "title": "Bastion workload scope",
    "explanation": "Azure Bastion provides supported RDP/SSH access to virtual machines using private connectivity. It is not a general web application firewall or DNS security service.",
    "tip": "Bastion = VM administration, not WAF.",
    "url": "https://learn.microsoft.com/en-us/azure/bastion/bastion-overview"
  },
  "490": {
    "title": "Two vs three tuple affinity",
    "explanation": "Client IP affinity uses source and destination IP; Client IP and protocol adds protocol to the hash. Default distribution uses five-tuple hashing.",
    "tip": "2-tuple IP; 3-tuple IP+protocol; 5-tuple default.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/distribution-mode-concepts"
  },
  "491": {
    "title": "Session persistence mode",
    "explanation": "Select a supported source-IP affinity mode to improve repeat backend selection. UDP protocol selection or floating IP does not provide equivalent affinity.",
    "tip": "Client IP and protocol = affinity mode.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/distribution-mode-concepts"
  },
  "492": {
    "title": "Bastion host scaling",
    "explanation": "Basic has fixed host capacity. Upgrade to a SKU supporting host scaling, check subnet size and calculate host instances against concurrent SSH/RDP workload assumptions.",
    "tip": "Supported SKU → host scaling → capacity.",
    "url": "https://learn.microsoft.com/en-us/azure/bastion/configuration-settings"
  },
  "493": {
    "title": "Sticky connections",
    "explanation": "Client IP and protocol is a persistence mode; None uses default hash distribution. Backend failures can still break affinity, so externalize application session state where possible.",
    "tip": "Affinity helps, but healthy backend changes can rehash.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/distribution-mode-concepts"
  },
  "494": {
    "title": "Native Bastion client",
    "explanation": "Enable native client support on a compatible Bastion SKU, ensure required permissions/connectivity, then use supported az network bastion rdp or ssh commands. Follow current client requirements.",
    "tip": "Supported SKU + native client setting + CLI command.",
    "url": "https://learn.microsoft.com/en-us/azure/bastion/connect-vm-native-client-windows"
  },
  "495": {
    "title": "Client IP persistence",
    "explanation": "Client IP mode maps eligible connections from a source IP to a backend using affinity hashing. It is independent of floating IP and idle timeout.",
    "tip": "Need stickiness? choose persistence.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/distribution-mode-concepts"
  },
  "496": {
    "title": "Bastion public IP compatibility",
    "explanation": "A public dedicated Bastion deployment requires a compatible static Standard public IP and regional configuration. Private-only or other SKU designs have different requirements; inspect the actual IP table.",
    "tip": "Basic public Bastion → static Standard IP.",
    "url": "https://learn.microsoft.com/en-us/azure/bastion/configuration-settings"
  },
  "497": {
    "title": "Session affinity distinction",
    "explanation": "Use Client IP persistence for source-based backend selection; health probes only decide whether a backend can receive traffic.",
    "tip": "Affinity chooses; probe checks.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/distribution-mode-concepts"
  },
  "498": {
    "title": "Load balancer distribution",
    "explanation": "Session persistence controls the distribution hash; idle timeout controls inactivity; Floating IP controls frontend-to-backend address mapping.",
    "tip": "Persistence ≠ idle timeout ≠ floating IP.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/distribution-mode-concepts"
  },
  "499": {
    "title": "Cross-subscription VM moves",
    "explanation": "Validate moving a VM and its required dependent resources, such as disks, NICs and applicable VNet/IP resources, under current move constraints. Do not assume every associated storage account must move.",
    "tip": "Move dependency graph, not just the VM.",
    "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/move-limitations/virtual-machines-move-limitations"
  },
  "500": {
    "title": "Source affinity recap",
    "explanation": "Client IP and protocol can keep eligible flows associated with a backend using source/destination IP and protocol. Application-level session continuity still needs resilient state management.",
    "tip": "IP + protocol = three-tuple persistence.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/distribution-mode-concepts"
  }
});
