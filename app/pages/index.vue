<template>
  <div>
    <SectionsHeroSection
      :owner="portfolioData.owner"
      :tagline="portfolioData.brand.tagline"
      :tagline-en="portfolioData.brand.taglineEn"
      :hero-pill="portfolioData.brand.heroPill"
    />

    <SectionsAboutSection :owner="portfolioData.owner" />

    <SectionsSkillsSection :skills="portfolioData.skills" />

    <SectionsProjectsSection :projects="portfolioData.projects" />

    <SectionsExperienceCertificatesSection
      :experiences="portfolioData.experiences"
      :certificates="portfolioData.certificates"
    />

    <SectionsContactSection :contact="portfolioData.contact" />
  </div>
</template>

<script setup lang="ts">
import { portfolioData } from '~/data/portfolioData'

const { initPreferences, lang } = useSitePreferences()

onMounted(() => {
  initPreferences()
})

useHead(() => {
  const isEnglish = lang.value === 'en'

  return {
    title: `${portfolioData.owner.name} — ${isEnglish ? portfolioData.brand.taglineEn : portfolioData.brand.tagline}`,
    meta: [
      {
        name: 'description',
        content: isEnglish ? portfolioData.owner.bioEn : portfolioData.owner.bio
      }
    ]
  }
})
</script>
