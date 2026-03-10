export const SITE_CONFIG = {
  name: "CMSS",
  fullName: "Centre for Maritime Safety and Security in Tanzania",
  tagline: "Safeguarding Tanzania's Waters",
  description:
    "A registered non-governmental organization working to promote safety, security, and sustainability across Tanzania's marine and inland waters.",
  url: "https://cmss.or.tz",
  email: "info@cmss.or.tz",
  phone: "+255 788 229 111",
  address: {
    building: "RITA Tower, 9th Floor",
    plot: "Plot no. 277/11",
    street: "Makunganya/Simu Street",
    poBox: "P.O. Box 9183",
    city: "Dar es Salaam",
    country: "Tanzania",
  },
} as const;

export const SOCIAL_LINKS = [
  { name: "LinkedIn", href: "https://linkedin.com/company/cmss-tanzania", icon: "linkedin" },
  { name: "Instagram", href: "https://instagram.com/cmss_tanzania", icon: "instagram" },
  { name: "Facebook", href: "https://facebook.com/cmsstanzania", icon: "facebook" },
  { name: "YouTube", href: "https://youtube.com/@cmsstanzania", icon: "youtube" },
  { name: "Twitter", href: "https://twitter.com/cmss_tanzania", icon: "twitter" },
] as const;

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Our Team",
    href: "/team/founders",
    children: [
      { label: "Founders", href: "/team/founders" },
      { label: "Board Members", href: "/team/board" },
    ],
  },
  {
    label: "Projects",
    href: "/projects",
    children: [
      { label: "Projects", href: "/projects" },
      { label: "Training", href: "/projects/training" },
    ],
  },
  {
    label: "Publications",
    href: "/publications/events",
    children: [
      { label: "Events", href: "/publications/events" },
      { label: "Newsletters", href: "/publications/newsletters" },
    ],
  },
  {
    label: "Get Involved",
    href: "/volunteer",
    children: [
      { label: "Volunteer", href: "/volunteer" },
      { label: "Donate", href: "/donate" },
      { label: "Make a Payment", href: "/pay" },
      { label: "Partner With Us", href: "/partner-with-us" },
    ],
  },
] as const;

export const PARTNERS = [
  { name: "Norad", logo: "/images/partners/norad.svg", href: "https://www.norad.no" },
  { name: "Greenpeace", logo: "/images/partners/greenpeace.svg", href: "https://www.greenpeace.org" },
  { name: "SF Nexus", logo: "/images/partners/sfnexus.svg", href: "#" },
  { name: "African Development Bank", logo: "/images/partners/afdb.svg", href: "https://www.afdb.org" },
  { name: "IMLI", logo: "/images/partners/imli.svg", href: "https://www.imli.org" },
  { name: "United Republic of Tanzania", logo: "/images/partners/tanzania.svg", href: "#" },
  { name: "US Embassy in Tanzania", logo: "/images/partners/usembassy.svg", href: "#" },
  { name: "The Nature Conservancy", logo: "/images/partners/tnc.svg", href: "https://www.nature.org" },
  { name: "GIZ", logo: "/images/partners/giz.svg", href: "https://www.giz.de" },
  { name: "UNDP", logo: "/images/partners/undp.svg", href: "https://www.undp.org" },
  { name: "UNEP", logo: "/images/partners/unep.svg", href: "https://www.unep.org" },
  { name: "FAO", logo: "/images/partners/fao.svg", href: "https://www.fao.org" },
  { name: "Sea Grant", logo: "/images/partners/seagrant.svg", href: "#" },
] as const;

export const CORE_VALUES = [
  {
    title: "Stewardship",
    description:
      "We champion responsible use and protection of aquatic ecosystems for current and future generations.",
    icon: "Shield",
  },
  {
    title: "Collaboration",
    description:
      "We work in partnerships with communities, institutions, and government bodies to co-create solutions.",
    icon: "Users",
  },
  {
    title: "Integrity",
    description:
      "We uphold transparency, accountability, and ethical conduct in all our engagements.",
    icon: "Scale",
  },
  {
    title: "Resilience",
    description:
      "We promote adaptive strategies that strengthen maritime preparedness and climate responsiveness.",
    icon: "Anchor",
  },
  {
    title: "Innovation",
    description:
      "We embrace data-driven approaches and emerging technologies to enhance maritime governance.",
    icon: "Lightbulb",
  },
  {
    title: "Equity",
    description:
      "We advocate for inclusive participation and gender-responsive practices in maritime safety and resource management.",
    icon: "Heart",
  },
] as const;

export const HERO_SLIDES = [
  {
    heading: "Harnessing expertise.",
    subheading:
      "With deep knowledge of maritime operations, security frameworks and local realities, CMSS combines global experience with regional insight.",
    image: "/images/hero/slide-1.avif",
  },
  {
    heading: "Diverse cooperation opportunities.",
    subheading:
      "Whether through joint initiatives, training programs, or strategic partnerships, we provide flexible models of cooperation tailored to maritime needs.",
    image: "/images/hero/slide-2.avif",
  },
  {
    heading: "Protecting our oceans.",
    subheading:
      "Advancing maritime safety, security, and environmental stewardship across Tanzania's marine and inland waters.",
    image: "/images/hero/slide-3.avif",
  },
  {
    heading: "Building resilient futures.",
    subheading:
      "Fostering collaboration, building institutional capacity, and promoting evidence-based practices that safeguard ocean resources.",
    image: "/images/hero/slide-4.avif",
  },
] as const;

export const TEAM_MEMBERS = {
  founders: [
    {
      name: "David Mulokozi",
      role: "Executive Director",
      slug: "david-mulokozi",
      image: "/images/team/david-mulokozi.jpg",
      bio: "Leading CMSS with a vision to advance maritime safety and security across Tanzania's waters. With extensive experience in maritime governance and policy development, David has been instrumental in building partnerships across government, academic, and international organizations.",
      linkedin: "#",
    },
    {
      name: "Vedastus Thomas",
      role: "Board Member",
      slug: "vedastus-thomas",
      image: "/images/team/vedastus-thomas.jpg",
      bio: "A seasoned maritime professional bringing deep expertise in ocean governance and coastal community development to CMSS's strategic direction.",
      linkedin: "#",
    },
    {
      name: "Theobaldina Francis",
      role: "Board Member",
      slug: "theobaldina-francis",
      image: "/images/team/theobaldina-francis.jpg",
      bio: "Dedicated to advancing inclusive participation and gender-responsive practices in Tanzania's maritime sector.",
      linkedin: "#",
    },
  ],
  board: [
    {
      name: "Vedastus Thomas",
      role: "Board Member",
      slug: "vedastus-thomas",
      image: "/images/team/vedastus-thomas.jpg",
      bio: "A seasoned maritime professional bringing deep expertise in ocean governance and coastal community development to CMSS's strategic direction.",
      linkedin: "#",
    },
    {
      name: "Theobaldina Francis",
      role: "Board Member",
      slug: "theobaldina-francis",
      image: "/images/team/theobaldina-francis.jpg",
      bio: "Dedicated to advancing inclusive participation and gender-responsive practices in Tanzania's maritime sector.",
      linkedin: "#",
    },
  ],
} as const;
