<script lang="ts" setup>
definePageMeta({
  middleware: ["guest"],
  layout: "admin",
});
const { t } = useI18n();

const { init, notify } = useToast()

const SettingsStore = useSettingsStore();
const { selectFrom, general } = storeToRefs(SettingsStore);

SettingsStore.fetchSettingsInit();
SettingsStore.fetchSettingsGeneral();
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
}

const processing = ref<boolean>(false);
const errors = ref<Errors>({});
const status = ref<string | null>(null);

const handleSettings = async () => {
  processing.value = true;
  errors.value = {};


  const { error } = await SettingsStore.saveSettingsGeneral(
    "general",
    general.value
  );

  errors.value = error.value?.data?.errors ?? {};

  if(Object.keys(errors.value).length ==  0){
    // notify()
    init({ message: "General Settings Saved Successfully!", color: 'success' })

  }
  processing.value = false;


};
</script>
<template>
  <Head>
    <title>{{ t("settings.general.description") }}</title>
  </Head>
  <main class="flex flex-col space-y-6 md:space-y-4">
    <h3 class="va-h3">{{ t("settings.general.description") }}</h3>

    <form
      @submit.prevent="handleSettings()"
      class="flex flex-col gap-4"
      v-if="general"
    >
      <section
        class="flex flex-col p-4 space-y-4 bg-white shadow-md shadow-gray-200 rounded-lg"
      >
        <h3 class="text-2xl font-bold leading-[30px];">{{ t("settings.general.description") }}</h3>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <VaInput
            v-model="general.APP_NAME"
            class="mb-6"
            immediate-validation
            :error="errors?.APP_NAME?.[0] !== undefined"
            :error-messages="errors?.APP_NAME?.[0]"
            :label=' t("settings.general.website_name")'
          />

          <VaInput
            v-model="general.APP_URL"
            class="mb-6"
            immediate-validation
            :error="errors?.APP_URL?.[0] != undefined"
            :error-messages="errors?.APP_URL?.[0]"
            :label=' t("settings.general.website_url")'

          />

          <VaInput
            v-model="general.EMAIL_WEBSITE"
            type="email"
            class="mb-6"
            immediate-validation
            :error="errors?.EMAIL_WEBSITE?.[0] !== undefined"
            :error-messages="errors?.EMAIL_WEBSITE?.[0]"
            :label=' t("settings.general.email_website")'

          />

          <VaSelect
            v-model="general.DEFAULT_COUNTRY"

            :label=' t("settings.general.country")'

            :error="errors?.DEFAULT_COUNTRY?.[0] !== undefined"
            :error-messages="errors?.DEFAULT_COUNTRY?.[0]"
            :options="selectFrom.countries"
            :value-by="(option) => option.value"
            :placeholder='t("common.select_an_option")'
            
            searchable
            highlight-matched-text
            immediate-validation
          />

          <VaSelect
            v-model="general.DEFAULT_CURRENCY"

            :label=' t("settings.general.currency")'

            :error="errors?.DEFAULT_CURRENCY?.[0] !== undefined"
            :error-messages="errors?.DEFAULT_CURRENCY?.[0]"
            :options="selectFrom.currencies"
            :value-by="(option) => option.value"
            :placeholder='t("common.select_an_option")'
            searchable
            immediate-validation
            highlight-matched-text
          />

          <VaSelect
            v-model="general.DEFAULT_LANGUAGE"

            :label=' t("settings.general.language")'
            :error="errors?.DEFAULT_LANGUAGE?.[0] !== undefined"
            :error-messages="errors?.DEFAULT_LANGUAGE?.[0]"
            immediate-validation
            :options="selectFrom.languages"
            :value-by="(option) => option.value"
            :placeholder='t("common.select_an_option")'
            searchable
            highlight-matched-text
          />
        </div>
      </section>

      <section
        class="flex flex-col p-4 space-y-4 bg-white shadow-md shadow-gray-200 rounded-lg"
      >
        <h3 class="text-2xl font-bold leading-[30px];">{{ t("settings.general.gtm_settings") }}</h3>

        <div class="flex flex-col gap-6">
          <VaSwitch
            v-model="general.GTM_ENABLED"
            :label=' t("settings.general.enable_gtm")'

            label="Enable GTM"
            right-label
          />
          <VaInput
            :error="errors?.GTM?.[0] !== undefined"
            :error-messages="errors?.GTM?.[0]"
            immediate-validation
            v-model="general.GTM"
            :disabled="!general.GTM_ENABLED"
            class="mb-6"
            :messages="message"
            :label='t("settings.general.gtm_id")'
          />
        </div>
      </section>

      <section
        class="flex flex-col p-4 space-y-4 bg-white shadow-md shadow-gray-200 rounded-lg"
      >
        <h3 class="text-2xl font-bold leading-[30px];">{{ t("settings.general.google_map_settings")}}</h3>

        <div class="flex flex-col gap-6">
          <VaSwitch
            v-model="general.GOOGLE_MAP_ENABLED"
            :label=' t("settings.general.enable_google_map")'
            right-label
          />
          <VaInput
            :error="errors?.GOOGLE_MAP_API_KEY?.[0] !== undefined"
            :error-messages="errors?.GOOGLE_MAP_API_KEY?.[0]"
            immediate-validation
            :disabled="!general.GOOGLE_MAP_ENABLED"
            v-model="general.GOOGLE_MAP_API_KEY"
            class="mb-6"
            :label=' t("settings.general.google_map_api_key")'
            :messages="message"

          />
        </div>
      </section>

      <section
        class="flex flex-col p-4 space-y-4 bg-white shadow-md shadow-gray-200 rounded-lg"
      >
        <h3 class="text-2xl font-bold leading-[30px];">{{ t('settings.general.gdpr_policy') }}</h3>

        <div class="flex flex-col gap-6">
          <VaSwitch v-model="general.GDPR" :label="t('settings.general.gdpr_policy')" right-label />
        </div>
      </section>

      <section
        class="flex flex-col p-4 space-y-4 bg-white shadow-md shadow-gray-200 rounded-lg"
      >
        <h3 class="text-2xl font-bold leading-[30px];">{{t('settings.general.support_settings')}}</h3>

        <div class="flex flex-col gap-6">
          <VaSwitch
            v-model="general.SUPPORT_ENABLED"

            :label="t('settings.general.enable_user_support')"
            right-label
          />
          <VaInput
            :error="errors?.SUPPORT_EMAIL?.[0] !== undefined"
            :error-messages="errors?.SUPPORT_EMAIL?.[0]"
            immediate-validation
            type="email"
            :disabled="!general.SUPPORT_ENABLED"
            v-model="general.SUPPORT_EMAIL"
            class="mb-6"
            :messages="message"
            :label="t('settings.general.support_email')"
          />
        </div>
      </section>

      <section
        class="flex flex-col p-4 space-y-4 bg-white shadow-md shadow-gray-200 rounded-lg"
      >
        <div class="flex flex-col gap-6">
          <VaButton type="submit"
          :class="{ 'opacity-25': processing }"
            :disabled="processing"
            :loading="processing"
          >{{ t('settings.general.save') }}</VaButton>
        </div>
      </section>
    </form>
  </main>
</template>
