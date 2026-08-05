export const siteConfig = {
  name: "SS Store and Suppliers",
  shortName: "SS Store & Suppliers",
  tagline: "Bardibas's Trusted CCTV & Security Camera Specialists",
  description:
    "Sales, installation, and after-sales support for CCTV cameras, DVR/NVR systems, and complete surveillance solutions in Bardibas, Mahottari, Nepal.",
  location: {
    city: "Bardibas",
    district: "Mahottari",
    province: "Madhesh Province",
    country: "Nepal",
    full: "Bardibas, Mahottari, Nepal",
  },
  contact: {
    email: "ssstoreandsuppliers@gmail.com",
    phone: "+977 981-5870657",
    phoneHref: "tel:+9779815870657",
    emailHref: "mailto:ssstoreandsuppliers@gmail.com",
    whatsappHref: "https://wa.me/9779815870657",
    facebook:
      "https://www.facebook.com/p/S-S-Store-Suppliers-Bardibas-100064290001230/",
  },
  hours: [
    { day: "Sunday – Friday", time: "8:00 AM – 7:00 PM" },
    { day: "Saturday", time: "10:00 AM – 5:00 PM" },
  ],
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Why Us", href: "#why-us" },
  { label: "Owner's Message", href: "#owner" },
  { label: "Contact", href: "#contact" },
] as const;

export const brandPartners = ["Hikvision", "JDkee", "Hilook", "EZVIZ"] as const;
