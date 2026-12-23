<script setup lang="ts">
import { portfolioSiteUrl } from "../../composables/usePortfolioContent";

const withBaseUrl = (path: string) => {
  const baseUrl = useRuntimeConfig().app.baseURL;

  return `${baseUrl.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
};

useSeoMeta({
  title: "Justice Abutu | Laravel Engineer for Stalled Products",
  ogTitle: "Justice Abutu | Laravel Engineer for Stalled Products",
  description:
    "I finish stalled Laravel products and keep them running. See my case studies in payments, escrow, identity verification and inventory systems.",
  ogDescription:
    "I finish stalled Laravel products and keep them running. See my case studies in payments, escrow, identity verification and inventory systems.",
  ogImage: `${portfolioSiteUrl}/images/headshot.jpg`,
  ogType: "website",
  twitterCard: "summary",
});

useHead({
  link: [
    { rel: "canonical", href: `${portfolioSiteUrl}/portfolio/` },
    { rel: "icon", type: "image/png", href: withBaseUrl("favicon.png") },
  ],
});
</script>

<template>
  <PortfolioShowcase />
</template>

<style>
html,
body {
  margin: 0;
  min-height: 100%;
}

*,
body {
  font-family: "Lato", sans-serif;
}

#__nuxt {
  min-height: 100%;
}
</style>
