export type ArtName = "web" | "software" | "hosting" | "ai";

export const services = {
  label: "Our services",
  title: "We start with your business. Then we build what it needs.",
  items: [
    {
      art: "web" as ArtName,
      title: "Websites & E-commerce",
      text: "Give your customers a place to explore your services, see your work or shop online. We build websites from scratch around your brand, your customers and your business goals.",
      tags: ["Business websites", "E-commerce websites", "Landing pages", "Personal portfolio websites", "Booking and reservation websites"],
    },
    {
      art: "software" as ArtName,
      title: "Custom Software & Apps",
      text: "Tell us how your business works. We build digital products that make everyday tasks easier for your team and your customers.",
      tags: ["Web applications", "Mobile applications", "Business management systems", "Customer portals", "Custom dashboards"],
    },
    {
      art: "hosting" as ArtName,
      title: "Hosting & Website Care",
      text: "Once you’re live, our team can look after the technical side so you can focus on running your business.",
      tags: ["Domain management", "Website hosting", "Website maintenance", "Security and backups", "Performance optimisation"],
    },
    {
      art: "ai" as ArtName,
      title: "AI & Automation",
      text: "Give your team more time to focus on meaningful work by automating repetitive tasks and everyday business processes.",
      tags: ["AI-powered assistants", "Customer support automation", "Business workflow automation", "Document processing", "AI integrations"],
    },
  ],
};