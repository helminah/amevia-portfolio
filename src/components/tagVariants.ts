export type TagVariant =
  | "vue"
  | "react"
  | "wordpress"
  | "shopify"
  | "figma"
  | "html"
  | "css"
  | "javascript"
  | "seo"
  | "responsive"
  | "ecommerce"
  | "restaurant"
  | "motion";

export const tagLabels = {
  vue: "Vue.js",
  react: "React",
  wordpress: "WordPress",
  shopify: "Shopify",
  figma: "Figma",
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript",
  seo: "SEO",
  responsive: "Responsive",
  ecommerce: "E-commerce",
  restaurant: "Restauration",
  motion: "Motion Design",
} as const satisfies Record<TagVariant, string>;
