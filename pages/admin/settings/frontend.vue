<script lang="ts" setup>
definePageMeta({
  middleware: ["guest"],
  layout: "admin",
});

const { t } = useI18n();
const { init } = useToast();

const SettingsStore = useSettingsStore();
const { frontend } = storeToRefs(SettingsStore);

SettingsStore.fetchSettingsFrontend();

interface Errors {
  APP_NAME?: string;
  APP_URL?: string;
  EMAIL_WEBSITE?: string;
  DEFAULT_COUNTRY?: string;
  DEFAULT_CURRENCY?: string;
  DEFAULT_LANGUAGE?: string;
  GTM_ENABLED?: string;
  GTM?: string;
  GOOGLE_MAP_ENABLED?: string;
  GOOGLE_MAP_API_KEY?: string;
  GDPR?: string;
  SUPPORT_ENABLED?: string;
  SUPPORT_EMAIL?: string;
  FACEBOOK_URL?: string;
  TWITTER_URL?: string;
  YOUTUBE_URL?: string;
  LINKEDIN_URL?: string;
  INSTAGRAM_URL?: string;
  PINTEREST_URL?: string;
}

// const files (Logo, fav, social media image)
const files = ref<VaFile[]>([]);
const fileLogo = ref<VaFile | null>(null);

const processing = ref<boolean>(false);
const errors = ref<Errors>({});
const status = ref<string | null>(null);

const handleSettings = async () => {
  processing.value = true;
  errors.value = {};
  console.log(files.value, "filelogo")
  frontend.value.LOGO_PATH = fileLogo.value;
  const { error } = await SettingsStore.saveSettingsFrontend(frontend.value);
  console.log(error, "error")
 
  errors.value = error.value?.data?.errors ?? {};

  if(Object.keys(errors.value).length ==  0){
    // notify()
    init({ message: "General Settings Saved Successfully!", color: 'success' })

  }

  processing.value = false;
};

const fileAdded = (file: VaFile) => {
  console.log(file, "file")
  // files.value.push(file);
  fileLogo.value = file;
};
</script>
<template>
  <Head>
    <title>{{ t("settings.frontend.description") }}</title>
  </Head>
  <main class="flex flex-col space-y-6 md:space-y-4">
    <h3 class="va-h3">{{ t("settings.frontend.description") }}</h3>

    <form
      @submit.prevent="handleSettings()"
      class="flex flex-col gap-4"
      v-if="frontend"
    >


---{{ fileLogo }}---

      <!-- Colors Section -->
      <section
        class="flex flex-col p-4 space-y-4 bg-white shadow-md shadow-gray-200 rounded-lg relative"
      >
        <h3 class="text-2xl font-bold leading-[30px]">
          {{ t("settings.frontend.color_settings") }}
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <!-- Primary Color -->
          <VaColorInput
            v-model="frontend.COLOR_PRIMARY"
            class="w-full"
            :error="errors?.COLOR_PRIMARY?.[0] !== undefined"
            :error-messages="errors?.COLOR_PRIMARY?.[0]"
            :label="t('settings.frontend.color_primary')"
          />

          <!-- Secondary Color -->
          <VaColorInput
            v-model="frontend.COLOR_SECONDARY"
            class="w-full"
            :error="errors?.COLOR_SECONDARY?.[0] !== undefined"
            :error-messages="errors?.COLOR_SECONDARY?.[0]"
            :label="t('settings.frontend.color_secondary')"
          />

          <!-- Accent Color -->
          <VaColorInput
            v-model="frontend.COLOR_ACCENT"
            class="w-full"
            :error="errors?.COLOR_ACCENT?.[0] !== undefined"
            :error-messages="errors?.COLOR_ACCENT?.[0]"
            :label="t('settings.frontend.color_accent')"
          />

          <!-- Dark Color -->
          <VaColorInput
            v-model="frontend.COLOR_DARK"
            class="w-full"
            :error="errors?.COLOR_DARK?.[0] !== undefined"
            :error-messages="errors?.COLOR_DARK?.[0]"
            :label="t('settings.frontend.color_dark')"
          />

          <!-- Login Color -->
          <VaColorInput
            v-model="frontend.COLOR_LOGIN"
            class="w-full"
            :error="errors?.COLOR_LOGIN?.[0] !== undefined"
            :error-messages="errors?.COLOR_LOGIN?.[0]"
            :label="t('settings.frontend.color_login')"
          />

          <!-- Register Color -->
          <VaColorInput
            v-model="frontend.COLOR_REGISTER"
            class="w-full"
            :error="errors?.COLOR_REGISTER?.[0] !== undefined"
            :error-messages="errors?.COLOR_REGISTER?.[0]"
            :label="t('settings.frontend.color_register')"
          />
        </div>
      </section>

      <!-- File Upload Section -->
      <section
        class="flex flex-col p-4 space-y-4 bg-white shadow-md shadow-gray-200 rounded-lg"
      >
        <h3 class="text-2xl font-bold leading-[30px]">
          {{ t("settings.frontend.appearance_settings") }}
        </h3>

        <!-- Logo Upload -->
        <label class="text-xl font-bold">  {{ t("settings.frontend.logo") }}</label>

        <!-- upload file v-model="frontend.LOGO_PATH" -->
        <VaFileUpload v-model="frontend.LOGO_PATH" @fileAdded="fileAdded" type="single" fileTypes="png,jpeg,jpg" class="mb-6"  />

        <!-- Favicon Upload -->
        <label class="text-xl font-bold">  {{ t("settings.frontend.favicon") }}</label>

        <VaFileUpload v-model="frontend.FAV_PATH" type="single" fileTypes="png,jpeg,jpg,ico"  class="mb-6"  />

        <!-- Social Media Image Upload -->
        <label class="text-xl font-bold">  {{ t("settings.frontend.social_media_image") }}</label>
        <VaFileUpload
        fileTypes="png,jpeg,jpg" 
          v-model="frontend.SOCIAL_MEDIA_IMAGE_PATH"
          class="mb-6"
          type="single"

        />
      </section>

      <!-- Other Settings Section -->
      <section
        class="flex flex-col p-4 space-y-4 bg-white shadow-md shadow-gray-200 rounded-lg"
      >
        <h3 class="text-2xl font-bold leading-[30px]">
          {{ t("settings.frontend.seo_settings") }}
        </h3>

        <!-- Site Title -->
        <VaInput
          v-model="frontend.SITE_TITLE"
          class="mb-6"
          immediate-validation
          :error="errors?.SITE_TITLE?.[0] !== undefined"
          :error-messages="errors?.SITE_TITLE?.[0]"
          :label="t('settings.frontend.site_title')"
        />

        <!-- Site Description -->
        <VaInput
          v-model="frontend.SITE_DESCRIPTION"
          class="mb-6"
          immediate-validation
          :error="errors?.SITE_DESCRIPTION?.[0] !== undefined"
          :error-messages="errors?.SITE_DESCRIPTION?.[0]"
          :label="t('settings.frontend.site_description')"
        />

        <!-- Site Keywords -->
        <VaInput
          v-model="frontend.SITE_KEYWORDS"
          class="mb-6"
          immediate-validation
          :error="errors?.SITE_KEYWORDS?.[0] !== undefined"
          :error-messages="errors?.SITE_KEYWORDS?.[0]"
          :label="t('settings.frontend.site_keywords')"
        />

        <!-- Allow Index -->
        <VaSwitch
          v-model="frontend.ALLOW_INDEX"
          :label="t('settings.frontend.allow_index')"
          right-label
        />

        <!-- Allow Follow -->
        <VaSwitch
          v-model="frontend.ALLOW_FOLLOW"
          :label="t('settings.frontend.allow_follow')"
          right-label
        />
      </section>

      <!-- Menu Links Section -->
      <section
        class="flex flex-col p-4 space-y-4 bg-white shadow-md shadow-gray-200 rounded-lg"
      >
        <h3 class="text-2xl font-bold leading-[30px]">
          {{ t("settings.frontend.menu_links_settings") }}
        </h3>

        <!-- Header Menu Link -->
        <VaInput
          v-model="frontend.HEADER_MENU"
          class="mb-6"
          immediate-validation
          :error="errors?.HEADER_MENU?.[0] !== undefined"
          :error-messages="errors?.HEADER_MENU?.[0]"
          :label="t('settings.frontend.header_menu_link')"
        />

        <!-- Profile Menu Link -->
        <VaInput
          v-model="frontend.PROFILE_MENU"
          class="mb-6"
          immediate-validation
          :error="errors?.PROFILE_MENU?.[0] !== undefined"
          :error-messages="errors?.PROFILE_MENU?.[0]"
          :label="t('settings.frontend.profile_menu_link')"
        />

        <!-- Footer Menu Link -->
        <VaInput
          v-model="frontend.FOOTER_MENU"
          class="mb-6"
          immediate-validation
          :error="errors?.FOOTER_MENU?.[0] !== undefined"
          :error-messages="errors?.FOOTER_MENU?.[0]"
          :label="t('settings.frontend.footer_menu_link')"
        />
      </section>


      <!-- Social Media Section -->
      <section
  class="flex flex-col p-4 space-y-4 bg-white shadow-md shadow-gray-200 rounded-lg"
>
  <h3 class="text-2xl font-bold leading-[30px]">{{ t("settings.frontend.social_media_settings") }}</h3>

  <div class="flex flex-col gap-6">
    <VaInput
      v-model="frontend.FACEBOOK_URL"
      class="mb-6"
      immediate-validation
      :error="errors?.FACEBOOK_URL?.[0] !== undefined"
      :error-messages="errors?.FACEBOOK_URL?.[0]"
      :label="t('settings.frontend.facebook_url')"
    />
    <VaInput
      v-model="frontend.TWITTER_URL"
      class="mb-6"
      immediate-validation
      :error="errors?.TWITTER_URL?.[0] !== undefined"
      :error-messages="errors?.TWITTER_URL?.[0]"
      :label="t('settings.frontend.twitter_url')"
    />
    <VaInput
      v-model="frontend.YOUTUBE_URL"
      class="mb-6"
      immediate-validation
      :error="errors?.YOUTUBE_URL?.[0] !== undefined"
      :error-messages="errors?.YOUTUBE_URL?.[0]"
      :label="t('settings.frontend.youtube_url')"
    />
    <VaInput
      v-model="frontend.LINKEDIN_URL"
      class="mb-6"
      immediate-validation
      :error="errors?.LINKEDIN_URL?.[0] !== undefined"
      :error-messages="errors?.LINKEDIN_URL?.[0]"
      :label="t('settings.frontend.linkedin_url')"
    />
    <VaInput
      v-model="frontend.INSTAGRAM_URL"
      class="mb-6"
      immediate-validation
      :error="errors?.INSTAGRAM_URL?.[0] !== undefined"
      :error-messages="errors?.INSTAGRAM_URL?.[0]"
      :label="t('settings.frontend.instagram_url')"
    />
    <VaInput
      v-model="frontend.PINTEREST_URL"
      class="mb-6"
      immediate-validation
      :error="errors?.PINTEREST_URL?.[0] !== undefined"
      :error-messages="errors?.PINTEREST_URL?.[0]"
      :label="t('settings.frontend.pinterest_url')"
    />
  </div>
</section>


      <!-- Save Button Section -->
      <section
        class="flex flex-col p-4 space-y-4 bg-white shadow-md shadow-gray-200 rounded-lg"
      >
        <div class="flex flex-col gap-6">
          <VaButton
            type="submit"
            :class="{ 'opacity-25': processing }"
            :disabled="processing"
            :loading="processing"
          >
            {{ t("settings.frontend.save") }}
          </VaButton>
        </div>
      </section>
    </form>
  </main>
</template>
