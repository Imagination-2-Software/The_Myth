export const BUSINESS_INFO = {
  name: "THE MYTH SKY LOUNGE — VARANASI",
  shortName: "The Myth Sky Lounge",
  tagline: "Where Every Night Becomes a Story",
  address: {
    floor: "5th Floor",
    street: "Sigra, Opposite IP Mall, Above Big Bazaar",
    city: "Varanasi",
    state: "Uttar Pradesh",
    country: "India",
    full: "5th Floor, Sigra, Opposite IP Mall, Above Big Bazaar, Varanasi, Uttar Pradesh, India",
  },
  phone: {
    display: "+91 89484 55656",
    href: "tel:+918948455656",
  },
  instagram: {
    handle: "@themyth_skylounge",
    url: "https://www.instagram.com/themyth_skylounge/",
  },
  hours: {
    label: "OPEN DAILY",
    display: "3:00 PM – 12:00 AM",
    timezone: "Asia/Kolkata",
  },
  maps: {
    searchUrl:
      "https://www.google.com/maps/search/?api=1&query=The+Myth+Sky+Lounge+Sigra+Varanasi",
    embedUrl:
      "https://maps.google.com/maps?q=The+Myth+Sky+Lounge+Sigra+Varanasi&t=&z=15&ie=UTF8&iwloc=&output=embed",
    verificationStatus: "provisional-landmark" as const,
  },
} as const;
