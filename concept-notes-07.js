/* Original technical concept revision notes; not an independently verified answer key. */
window.az104ConceptNotes=Object.assign(window.az104ConceptNotes||{}, {
  "601": {
    "title": "Three-tier application isolation",
    "explanation": "The case study requires HTTPS-only public access and minimal open ports between web, processing and SQL tiers. Separate tiers into subnets and use narrowly scoped NSG rules (or ASGs referenced by rules) for required application flows. Do not assume the exact middle-tier port without the exhibit.",
    "tip": "Separate tiers; permit only required source, destination and port.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
  },
  "602": {
    "title": "Public HTTPS access",
    "explanation": "Expose the web tier through the appropriate frontend and permit inbound TCP destination 443 only on the web-tier scope. Middle and SQL tiers should not receive public HTTPS access merely because the web tier does.",
    "tip": "Internet → HTTPS 443 → web tier only.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
  },
  "603": {
    "title": "Stateful NSG rules",
    "explanation": "NSGs are stateful: return traffic for an allowed established flow does not need an independent reverse-direction allow rule. A newly initiated reverse connection is evaluated separately. ICMP ping and TCP 3389 RDP are distinct; inspect both rule tables and actual routing.",
    "tip": "Allowed request → stateful reply; new reverse request → evaluate again.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
  },
  "604": {
    "title": "Historical Basic Load Balancer",
    "explanation": "The case specifies internal Basic Load Balancer, whose historical backend requirement was one availability set or scale set. Basic retired September 30, 2025. Standard supports eligible VMs within one VNet without requiring one availability set. Ordinary VM redeploy does not change availability set membership.",
    "tip": "Basic = retired; Standard = eligible backends in VNet.",
    "url": "https://learn.microsoft.com/en-us/azure/load-balancer/skus"
  },
  "605": {
    "title": "Availability set membership",
    "explanation": "An availability set is selected at VM creation; changing it generally requires recreating the VM using preserved disks, not simply pressing Redeploy. The case's Basic SKU is retired, so use current Standard LB compatibility when designing new infrastructure.",
    "tip": "Redeploy changes host; recreate changes availability set.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/windows/change-availability-set"
  },
  "606": {
    "title": "Private VNet connectivity",
    "explanation": "Peering provides direct private connectivity between compatible VNets with nonoverlapping address ranges. An NSG filters traffic, and a route table selects a next hop; neither by itself creates a missing network connection. The appended case description lacks the full relevant VM/VNet mapping, so confirm the exhibit before grading.",
    "tip": "Peering connects; NSG filters; UDR directs.",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview"
  },
  "607": {
    "title": "Clone custom Azure RBAC role",
    "explanation": "Retrieve the built-in Reader role with Get-AzRoleDefinition, export its definition using ConvertTo-Json, then create a modified custom definition with a new name, appropriate assignable scopes and required permissions. Clear the inherited ID when preparing a new role.",
    "tip": "Get → JSON → edit name/ID/scope/actions → New-AzRoleDefinition.",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/custom-roles-powershell"
  },
  "608": {
    "title": "Department-specific authentication",
    "explanation": "Use a dynamic user security group based on the synchronized department attribute and target that group in a Conditional Access policy requiring MFA. Eligible P1 licensing is needed; protect the source attribute from unauthorized edits and use appropriate emergency access exclusions.",
    "tip": "Department attribute → dynamic group → Conditional Access → MFA.",
    "url": "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership"
  }
});
