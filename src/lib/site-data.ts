export const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const experiences = [
  {
    company: "TaskCraft Technologies LLP",
    period: "Jan 2023 - May 2025",
    summary:
      "Built OMS portals, ecommerce systems, and internal business products with a product-first engineering approach.",
    highlights: ["OMS Portal", "Ecommerce Systems", "Internal Business Products"],
  },
  {
    company: "Intelliatech Solutions",
    period: "Aug 2025 - Present",
    summary:
      "Leading frontend for an Australian finance LMS and a South African compliance platform used in enterprise workflows.",
    highlights: [
      "LMS for Australian finance company",
      "Compliance system for South African enterprise",
    ],
  },
];

export const projects = [
  {
    title: "LMS Platform",
    description:
      "Loan lifecycle platform with dense Excel-like dashboards, secure authentication, and drawdown/repayment workflows.",
    challenges:
      "Designed high-density data views without sacrificing clarity while keeping latency low for frequent business actions.",
    features: [
      "Excel-like dashboards",
      "Loan lifecycle management",
      "AWS Cognito auth",
      "Drawdowns and repayments",
    ],
    tech: ["Next.js", "TypeScript", "Redux Toolkit", "AWS Cognito", "Node.js"],
  },
  {
    title: "User Compliance System",
    description:
      "Enterprise compliance suite to manage role-based operations, signatures, and employee records with auditable workflows.",
    challenges:
      "Balanced strict process governance with a fast UX for daily ops and document-heavy flows.",
    features: ["PDF signing", "Role-based access", "Employee management", "Audit-friendly UI"],
    tech: ["React", "TypeScript", "Tailwind CSS", "Express", "MongoDB"],
  },
  {
    title: "Ecommerce Platforms",
    description:
      "Conversion-focused commerce interfaces with polished product browsing, cart optimization, and streamlined checkout.",
    challenges:
      "Improved conversion signals by reducing checkout friction and optimizing mobile-first product journeys.",
    features: ["Modern product UI", "Cart flow optimization", "Fast checkout UX", "Responsive storefront"],
    tech: ["React", "Zustand", "Node.js", "MongoDB", "Stripe"],
  },
];

export const skillGroups = [
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { title: "State Management", items: ["Redux Toolkit", "Zustand"] },
  { title: "Backend", items: ["Node.js", "Express", "MongoDB"] },
  { title: "UI Systems", items: ["shadcn/ui", "Material UI", "Bootstrap"] },
  { title: "Tools", items: ["GitHub", "Jira", "Postman", "ClickUp"] },
];
