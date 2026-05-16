export const social = [
  { url: "mailto:contact@ameviaagency.com", name: "mail" },
  { url: "https://www.instagram.com/amevia.sn/", name: "instagram" },
  { url: "https://www.linkedin.com/company/amevia/", name: "linkedin" },
] as const satisfies { url: string; name: "mail" | "github" | "instagram" | "linkedin" | "x" }[];
