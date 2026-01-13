export const siteConfig = {
  name: "Vipin Nautiyal",
  title: "Senior Full Stack & AI Engineer",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio.example",
  resumeUrl:
    "https://drive.google.com/file/d/1YKWtnhnoOp24T9zDykEznAZgajcyTdL8/view",
  social: {
    github: "https://github.com/Wuffle1125", // TODO: replace with your GitHub URL
    linkedin: "https://www.linkedin.com/in/vipin-nautiyal/", // TODO: replace with your LinkedIn URL
    twitter: "#",
  },
  contact: {
    toEmail: process.env.CONTACT_TO || process.env.RESEND_TO || "",
  },
};
