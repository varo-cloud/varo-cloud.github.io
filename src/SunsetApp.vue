<script setup lang="ts">
import { computed } from 'vue'
import { assetUrl } from '@/utils/assetUrl'

/**
 * Standalone "service discontinued" page. Makes no API calls, so the backend
 * can be shut down once this build is deployed.
 */
const isZh =
  window.location.pathname.startsWith('/zh') ||
  (!/^\/(en|en-US)(\/|$)/.test(window.location.pathname) &&
    navigator.language.toLowerCase().startsWith('zh'))

const copy = {
  'zh-CN': {
    title: 'Varo.cloud 已停止服务',
    badge: '服务已下线',
    heading: '感谢你一路相伴',
    body: [
      'Varo.cloud 产品已正式下线,网站、API 及相关服务均已停止运行。',
      '衷心感谢每一位创作者与开发者的信任与支持。',
    ],
    contactLabel: '如有疑问,请联系我们',
    switchLabel: 'English',
    footer: 'Varo.cloud',
  },
  'en-US': {
    title: 'Varo.cloud has been discontinued',
    badge: 'Service discontinued',
    heading: 'Thank you for being with us',
    body: [
      'Varo.cloud has been officially shut down. The website, API and all related services are no longer available.',
      'We are deeply grateful to every creator and developer who trusted and supported us.',
    ],
    contactLabel: 'Questions? Contact us at',
    switchLabel: '中文',
    footer: 'Varo.cloud',
  },
} as const

const t = computed(() => copy[isZh ? 'zh-CN' : 'en-US'])
const otherHref = isZh ? '/en' : '/zh-CN'

document.documentElement.lang = isZh ? 'zh-CN' : 'en'
document.title = t.value.title
</script>

<template>
  <main class="sunset">
    <div class="sunset__glow" aria-hidden="true" />
    <a class="sunset__lang" :href="otherHref">{{ t.switchLabel }}</a>

    <section class="sunset__card">
      <img
        class="sunset__logo"
        :src="assetUrl('/assets/brand/logo.svg')"
        alt=""
        width="72"
        height="72"
      />
      <img
        class="sunset__wordmark"
        :src="assetUrl('/assets/brand/varo-wordmark.svg')"
        alt="Varo.cloud"
        width="141"
        height="20"
      />
      <span class="sunset__badge">{{ t.badge }}</span>
      <h1 class="sunset__heading">{{ t.heading }}</h1>
      <p v-for="line in t.body" :key="line" class="sunset__text">{{ line }}</p>
      <p class="sunset__contact">
        {{ t.contactLabel }}
        <a href="mailto:support@varo.cloud">support@varo.cloud</a>
      </p>
    </section>

    <footer class="sunset__footer">© {{ new Date().getFullYear() }} {{ t.footer }}</footer>
  </main>
</template>

<style scoped>
.sunset {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 20px 72px;
  overflow: hidden;
  background: var(--bg-page);
  color: var(--text-primary);
}

.sunset__glow {
  position: absolute;
  top: -20%;
  left: 50%;
  width: 900px;
  height: 600px;
  transform: translateX(-50%);
  background: radial-gradient(closest-side, rgba(6, 182, 212, 0.22), transparent);
  pointer-events: none;
}

.sunset__lang {
  position: absolute;
  top: 24px;
  right: 24px;
  padding: 6px 14px;
  border: 1px solid var(--border-color);
  border-radius: 999px;
  font-size: 14px;
  color: var(--text-secondary);
  text-decoration: none;
  transition: background 0.15s, color 0.15s;
}

.sunset__lang:hover {
  background: var(--bg-hover);
  color: var(--text-primary);
}

.sunset__card {
  position: relative;
  width: 100%;
  max-width: 520px;
  padding: 48px 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 20px;
}

.sunset__logo {
  display: block;
  margin-bottom: 8px;
}

.sunset__wordmark {
  display: block;
  margin-bottom: 28px;
}

.sunset__badge {
  padding: 4px 12px;
  margin-bottom: 20px;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-tag);
  background: var(--bg-tag);
  border-radius: 999px;
}

.sunset__heading {
  margin: 0 0 16px;
  font-size: 28px;
  line-height: 1.3;
  font-weight: 600;
}

.sunset__text {
  margin: 0 0 12px;
  font-size: 16px;
  line-height: 1.7;
  color: var(--text-secondary);
}

.sunset__contact {
  margin: 20px 0 0;
  padding-top: 20px;
  width: 100%;
  border-top: 1px solid var(--border-color);
  font-size: 14px;
  color: var(--text-muted);
}

.sunset__contact a {
  color: var(--text-accent);
  text-decoration: none;
}

.sunset__contact a:hover {
  text-decoration: underline;
}

.sunset__footer {
  position: absolute;
  bottom: 24px;
  font-size: 13px;
  color: var(--text-muted);
}

@media (max-width: 480px) {
  .sunset__card {
    padding: 36px 24px;
  }
  .sunset__heading {
    font-size: 24px;
  }
}
</style>
