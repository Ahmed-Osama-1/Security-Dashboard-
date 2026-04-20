export const CONCEPTS = [
  {
    title: 'Identity layer (Phases 0-1)', color: '#185fa5',
    points: [
      'Break-glass accounts are the safety net for every other change',
      'MFA is the prerequisite — without it, device join has no identity assurance',
      'Legacy auth block removes the MFA bypass — do it early',
      'SSPR + Password Protection reduce helpdesk load immediately',
    ],
  },
  {
    title: 'Email trust layer (Phase 2)', color: '#6a1b9a',
    points: [
      'SPF tells the world who can send as your domain',
      'DKIM signs each email so tampering is detectable',
      'DMARC ties SPF+DKIM and enforces the policy (quarantine/reject)',
      'Defender email policies protect inbound — DNS records protect outbound reputation',
    ],
  },
  {
    title: 'Device trust layer (Phases 3-4)', color: '#639922',
    points: [
      'Entra ID join = device has a cryptographic identity in your tenant',
      'Intune compliance = device state is continuously verified against policy',
      'KFM + storage lockdown = data never touches local disk unprotected',
      'MAM wraps mobile apps so corporate data stays inside managed containers',
    ],
  },
  {
    title: 'Endpoint protection layer (Phase 5)', color: '#e65100',
    points: [
      'AV + cloud protection = known threats blocked at execution',
      'ASR rules = attacker techniques (macros, LSASS) blocked at the OS level',
      'CFA = ransomware cannot encrypt your files even if it runs',
      'EDR = visibility and auto-remediation when something gets through',
    ],
  },
  {
    title: 'Access enforcement layer (Phase 6)', color: '#185fa5',
    points: [
      'CA-004 without MFA fallback = only managed laptops get in, period',
      'Token protection = stolen tokens cannot be replayed on another device',
      'Windows Hello = passwords eliminated from the laptop sign-in flow',
      'Update rings = vulnerabilities patched before attackers can exploit them',
    ],
  },
  {
    title: 'Data & compliance layer (Phase 7)', color: '#0277bd',
    points: [
      "DLP = even if someone tries to email sensitive data out, it's blocked",
      'Sensitivity labels = data carries its own access rules wherever it travels',
      'Retention policies = data preserved for compliance and eDiscovery',
      'Alert policies = you know about breaches in minutes, not days',
    ],
  },
  {
    title: 'Operations & resilience (Phase 8)', color: '#854f0b',
    points: [
      'Attack simulator = measure and reduce human risk with real phishing tests',
      'Backup = last line of defense when everything else fails',
      'IR playbooks = pre-decided responses so you act fast, not slow, in a crisis',
      'SOC monitoring = continuous detection of what the preventive controls miss',
    ],
  },
  {
    title: 'Zero Trust Network (Phase 9)', color: '#00695c',
    points: [
      'Private Access = replace VPN with per-app identity-aware tunnels',
      'GSA client = lightweight agent on every device, no VPN client needed',
      'App segments = micro-segmentation so users reach only their specific apps',
      'Internet Access = cloud SWG filters all outbound web traffic at identity layer',
      'Firewall policy = blocks lateral movement if a device is compromised',
    ],
  },
  {
    title: 'Why order matters', color: '#e24b4a',
    points: [
      'MFA before device join — identity assurance must precede device trust',
      'KFM before CA-004 tighten — data must be safe before access is blocked',
      'ASR audit before block — one wrong rule stops Office from working',
      'DMARC none before reject — verify all senders before enforcing',
    ],
  },
]
