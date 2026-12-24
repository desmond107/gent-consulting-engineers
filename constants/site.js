// Single source of truth for company details shown across the site.
// Anything left empty ("" or []) is hidden automatically, so fill these in
// as the information becomes available.

export const site = {
  name: "Gent Consulting Engineers",
  shortName: "GCE",
  // The address the site is actually served from. Search engines and link
  // previews are pointed here, so it must be a working address. Change it to
  // the custom domain (and the same address in index.html and
  // public/robots.txt) once that domain is live.
  url: "https://gent-consulting-engineers.vercel.app",
  email: "gentconsult@gmail.com",
  phone: "+254 718 484 254",
  phoneHref: "tel:+254718484254",
  location: "Nairobi, Kenya",
  // Full street address / building, shown on the contact page when set.
  address: "",

  whatsapp: {
    // International format, digits only.
    number: "254718484254",
    message:
      "Hello Gent Consulting Engineers, I'd like to discuss a project.",
  },

  // Enquiries from both contact forms are emailed here via FormSubmit.
  // The very first submission sends a one-time activation email to this
  // address; click "Activate Form" in it and every enquiry after that is
  // delivered normally.
  formEndpoint: "https://formsubmit.co/ajax/gentconsult@gmail.com",

  // Company profile PDF, e.g. "/gce-company-profile.pdf" placed in /public.
  companyProfilePdf: "",

  // Only accounts that actually exist. Empty = icon hidden.
  socials: {
    linkedin: "",
    facebook: "",
    instagram: "",
    twitter: "",
  },

  // Professional registrations and memberships, shown as a trust strip.
  // Example: { body: "Engineers Board of Kenya", short: "EBK", detail: "Reg. No. 1234" }
  credentials: [],

  // Real, named client testimonials only.
  // Example: { quote: "...", name: "Jane Doe", role: "Project Manager", company: "Acme Ltd" }
  testimonials: [],

  // Teams shown on the home and about pages.
  // Add `photo: "/team/engineering.jpg"` once a real team photo is available.
  team: [
    {
      name: "Engineering Team",
      role: "Civil, structural & construction engineering",
      initials: "ET",
      bio: "Over 15 years of structural engineering design, construction and project management experience, from feasibility through to site supervision.",
      photo: "",
    },
    {
      name: "Architectural Team",
      role: "Architectural design & BIM",
      initials: "AT",
      bio: "Architectural design and Building Information Modeling, coordinated with our engineers at every Level of Development.",
      photo: "",
    },
  ],
};

export const whatsappLink = (text = site.whatsapp.message) =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`;
