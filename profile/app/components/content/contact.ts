// Replace every placeholder here before publishing
const whatsapp = "https://wa.me/94XXXXXXXXX";

export const cta = {
  title: "Let’s build a website that helps people see your business in a whole new way.",
  text: ["Tell us a little about your business, what you’re struggling with and where you want to go.", "We’ll figure out the rest together."],
  primary: { label: "Message us on WhatsApp", href: whatsapp },
  links: [
    { label: "Send an enquiry", href: "mailto:[Official email]" },
    { label: "Book a call", href: "#" }, // your booking page
  ],
  audit: {
    eyebrow: ["Not ready to commit?", "Already have a website?"],
    title: "Get a free website audit.",
    text: "We’ll review your website and identify what could be improved across design, content, usability and customer experience.",
    action: { label: "Request a free audit", href: `${whatsapp}?text=${encodeURIComponent("Hi Binory, I’d like a free website audit.")}` },
  },
};

export const footer = {
  brand: "Binory",
  tagline: "One website to show customers what you do best.",
  contact: [
    { label: "WhatsApp", value: "[Number]", href: whatsapp },
    { label: "Email", value: "[Official email]", href: "mailto:[Official email]" },
    { label: "Website", value: "[Website URL]", href: "#" },
    { label: "Location", value: "Sri Lanka" },
  ],
  social: [
    { label: "LinkedIn", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
  ],
};