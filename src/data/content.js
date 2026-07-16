export const profile = {
  name: "Ziad Ahmed",
  fullName: "Ziad Ahmed Gaber Ahmed",
  role: "Jr. Network Security Engineer",
  tagline: "CCNA Certified · Cybersecurity Enthusiast",
  location: "Egypt",
  email: "aziad4200@gmail.com", // placeholder — update with real contact email
  linkedin: "https://www.linkedin.com/in/ziiadahmed", // placeholder — update with real profile URL
  photo: "/profile/ziad.jpg",
  bio: "I am a Computer Science and Technology student with a core focus on Network Security. Through my deep dive into IT systems and networking technologies, I've built a solid foundation that allows me to understand how data flows and how to safeguard it against potential threats. I have hands-on experience with various networking technologies, and my goal is to leverage my passion and skills to protect and secure systems with the highest level of efficiency.",
  education: {
    school: "Arab Open University, Egypt",
    program: "B.Sc. Computer Science — Network Security focus",
    detail: "Building a solid foundation in networking (CCNA200-301) alongside a dedicated Network Security track covering secure architecture and infrastructure defense.",
  },
};

export const skills = [
  { group: "Networking", items: ["CCNA (R&S)", "Enterprise Networking", "VLANs & Switching", "Routing (Static/Dynamic)"] },
  { group: "Security", items: ["Network Security", "Firewall Configuration", "Threat Intelligence", "Security Governance & Risk"] },
  { group: "Platforms & Tools", items: ["Cisco Packet Tracer", "Huawei eNSP", "FortiGate", "Wireshark"] },
];

export const certifications = [
  {
    id: "ctiga",
    title: "Certified Threat Intelligence & Governance Analyst (CTIGA)",
    issuer: "Red Team Leaders",
    date: "February 2026",
    detail: "Score 97% · Threat intelligence, security governance, risk-driven decision making",
    image: "/certs/ctiga-certificate.jpg",
  },
  {
    id: "fortinet",
    title: "Fortinet Certified Fundamentals in Cybersecurity",
    issuer: "Fortinet Training Institute",
    date: "Dec 2024 — valid until Dec 2026",
    detail: "Core cybersecurity fundamentals on the Fortinet Security Fabric",
    image: "/certs/fortinet-fundamentals.jpg",
  },
  {
    id: "hcia-nti",
    title: "HCIA-Security",
    issuer: "NTI × Huawei — Egyptian Talent Academy",
    date: "2024 · 80 hrs",
    detail: "Score 84.5% · Huawei security architecture & defense operations",
    image: "/certs/hcia-security-nti.jpg",
  },
  {
    id: "hcia-huawei",
    title: "HCIA-Security V4.0 Course",
    issuer: "Huawei Talent Online",
    date: "Nov 2024",
    detail: "Completed course assessment on Huawei security fundamentals",
    image: "/certs/hcia-security-huawei.jpg",
  },
  {
    id: "ccna-enterprise",
    title: "CCNA: Enterprise Networking, Security & Automation",
    issuer: "Cisco Networking Academy — via AOU Egypt",
    date: "Feb 2025",
    detail: "Third module of the CCNA track — enterprise-scale network security",
    image: "/certs/ccna-enterprise.jpg",
  },
  {
    id: "ccna-switching",
    title: "CCNA: Switching, Routing & Wireless Essentials",
    issuer: "Cisco Networking Academy — via AOU Egypt",
    date: "Dec 2024",
    detail: "Second module of the CCNA track",
    image: "/certs/ccna-switching-routing.jpg",
  },
  {
    id: "ccna-intro",
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy — via AOU Egypt",
    date: "Nov 2024",
    detail: "First module of the CCNA track — networking fundamentals",
    image: "/certs/ccna-intro-networks.jpg",
  },
  {
    id: "ccna-aou",
    title: "Cisco CCNA — Certificate of Participation & Completion",
    issuer: "Arab Open University, Egypt",
    date: "Sep — Dec 2024",
    detail: "Full CCNA program completion, offered through AOU Egypt",
    image: "/certs/aou-ccna-participation.jpg",
  },
  {
    id: "itida-nti",
    title: "Network Security — Summer Training",
    issuer: "ITIDA × National Telecommunication Institute (NTI)",
    date: "Aug 2025 · 120 hrs",
    detail: "Score 96.5% · 90 technical + 30 soft-skill hours",
    image: "/certs/itida-nti-training.jpg",
  },
  {
    id: "tmg",
    title: "Certificate of Internship — Information Technology",
    issuer: "Talaat Moustafa Group (TMG)",
    date: "Jul 2025",
    detail: "University students' internship program, IT department",
    image: "/certs/tmg-internship.jpg",
  },
];

export const projects = [
  {
    id: "enterprise-network",
    title: "Enterprise Network Design & Implementation",
    tag: "CCNA Lab",
    description:
      "Designed and deployed a simulated enterprise network with VLAN segmentation, static and dynamic routing, and core services (DHCP, NAT) to reflect real branch-office topology.",
    tools: ["Cisco Packet Tracer", "OSPF", "VLANs", "DHCP/NAT"],
  },
  {
    id: "hardening-lab",
    title: "Network Security Hardening Lab",
    tag: "HCIA-Security",
    description:
      "Built and secured a network infrastructure applying firewall policy design, access control lists, and intrusion-prevention concepts within a Huawei eNSP training environment.",
    tools: ["Huawei eNSP", "ACLs", "IPS Concepts", "Security Zones"],
  },
  {
    id: "firewall-config",
    title: "Firewall Configuration & Threat Prevention",
    tag: "Fortinet",
    description:
      "Applied FortiGate fundamentals to configure firewall rule sets and monitor traffic for threat indicators, translating Fortinet Security Fabric concepts into a working policy set.",
    tools: ["FortiGate", "Security Policies", "Traffic Monitoring"],
  },
  {
    id: "threat-intel-report",
    title: "Threat Intelligence Analysis Report",
    tag: "CTIGA",
    description:
      "Produced a structured threat-intelligence report translating raw indicators into actionable findings, following a governance-driven analysis methodology.",
    tools: ["Threat Analysis", "Risk Assessment", "Reporting"],
  },
];
