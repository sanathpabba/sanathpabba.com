import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://sanathpabba.com/",
    title: "Sanath Pabba",
    description:
      "Personal site of Sanath Pabba: writing, apps and Databricks work.",
    author: "Sanath Pabba",
    profile: "https://github.com/sanathpabba",
    // No file in public/ → the generated /og.png is used for social previews.
    ogImage: "og-image.jpg",
    lang: "en",
    timezone: "America/Toronto",
    dir: "ltr",
  },
  posts: {
    perPage: 6,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github", url: "https://github.com/sanathpabba" },
    // TODO: uncomment and fill in your real profiles.
    // { name: "linkedin", url: "https://www.linkedin.com/in/<your-handle>/" },
    // { name: "x", url: "https://x.com/<your-handle>" },
    // { name: "mail", url: "mailto:<you>@example.com" },
  ],
  shareLinks: [
    { name: "x", url: "https://x.com/intent/post?url=" },
    {
      name: "linkedin",
      url: "https://www.linkedin.com/sharing/share-offsite/?url=",
    },
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
