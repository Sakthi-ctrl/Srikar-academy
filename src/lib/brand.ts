export const BRAND_TOKENS = {
  colors: {
    primaryRed: "#B90012",
    darkRed: "#8F0010",
    deepBlack: "#111111",
    charcoal: "#292929",
    royalGold: "#F2B400",
    pureWhite: "#FFFFFF",
    lightGrey: "#F5F5F5",
    borderGrey: "#E5E5E5",
    mutedText: "#666666",
  },
} as const;

export const ACADEMY_INFO = {
  name: "Srikara Academy",
  legalName: "Srikara Training And Placement Academy",
  tagline: "Training And Placement Academy",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://srikaraacademy.com",
  announcementText:
    "Explore Professional Training Programmes at Srikara Academy — Official Zoho Partner for Zoho Books Training.",
  phoneDisplay: "+91 98430 93936",
  phoneHref: "tel:+919843093936",
  email: "info@srikaraacademy.com",
  supportEmail: "srikaracbe@gmail.com",
  addressLine1: "2nd Floor, MM Towers, 1083, 3rd Street",
  addressLine2: "Cross Cut Road, Gandhipuram, Coimbatore, Tamil Nadu – 641012",
  fullAddress:
    "2nd Floor, MM Towers, 1083, 3rd Street, Cross Cut Road, Gandhipuram, Coimbatore, Tamil Nadu – 641012",
  hours: "Mon – Sat: 09:00 AM – 08:30 PM | Sun: 09:00 AM – 12:30 PM",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=MM+Towers+1083+3rd+Street+Cross+Cut+Road+Gandhipuram+Coimbatore+641012",
  social: {
    facebook:
      "https://www.facebook.com/people/Srikara-Training-Placement-Academy-in-Coimbatore/61580276519290/",
    instagram: "https://www.instagram.com/srikara_coimbatore/",
  },
  assets: {
    logoHorizontal: "/brand/srikara-logo.png",
    logoFooter: "/brand/srikara-logo-footer.png",
    shieldEmblem: "/brand/srikara-shield.png",
  },
} as const;
