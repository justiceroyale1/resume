<script setup lang="ts">
import { portfolioSiteUrl } from "../composables/usePortfolioContent";

useSeoMeta({
  title: "Justice Abutu | Senior Laravel Engineer | Résumé",
  ogTitle: "Justice Abutu | Senior Laravel Engineer | Résumé",
  description:
    "Résumé of Justice Abutu, a senior Laravel engineer with seven years of experience in payments, escrow and identity verification. Based in Abuja, Nigeria.",
  ogDescription:
    "Résumé of Justice Abutu, a senior Laravel engineer with seven years of experience in payments, escrow and identity verification. Based in Abuja, Nigeria.",
  ogImage: `${portfolioSiteUrl}/images/headshot.jpg`,
  ogType: "website",
  twitterCard: "summary",
});
</script>
<template>
  <AtsResume />
</template>
<style>
html,
body {
  margin: 0;
  min-height: 100%;
  font-family: "Lato", sans-serif;
}

#__nuxt {
  min-height: 100%;
}

body {
  background: #f3f5f8;
}

@media print {

  html,
  body,
  #__nuxt {
    height: auto !important;
    min-height: 0 !important;
    overflow: visible !important;
  }

  body {
    background: #fff;
  }
}
</style>
