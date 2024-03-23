<script lang="ts" setup>
definePageMeta({
  middleware: ["guest"],
  layout: "admin",
});

const { t } = useI18n();
const { init } = useToast();

const SettingsStore = useSettingsStore();
const { smtp } = SettingsStore;

SettingsStore.fetchSettingsSMTP();

interface Errors {
  MAIL_HOST?: string;
  MAIL_PORT?: string;
  MAIL_USERNAME?: string;
  MAIL_PASSWORD?: string;
  MAIL_ENCRYPTION?: string;
  MAIL_FROM_ADDRESS?: string;
  MAIL_FROM_NAME?: string;
}

const processing = ref<boolean>(false);
const errors = ref<Errors>({});

const handleSettings = async () => {
  processing.value = true;
  errors.value = {};
  console.log(smtp, "smtp");

  const { error } = await SettingsStore.saveSettingsSMTP(smtp);


  errors.value = error.value?.data?.errors ?? {};

  if (Object.keys(errors.value).length === 0) {
    init({ message: t('settings.smtp.saved_successfully'), color: 'success' });
  }

  processing.value = false;
};

const mailEncryptionOptions = [
  { value: 'tls', text: t('settings.smtp.tls') },
  { value: 'ssl', text: t('settings.smtp.ssl') },
  { value: 'null', text: t('settings.smtp.none') }
];
</script>
<template>

<Head>
    <title>{{ t("settings.smtp.description") }}</title>
  </Head>
  <main class="flex flex-col space-y-6 md:space-y-4">
    <h3 class="va-h3">{{ t("settings.smtp.description") }}</h3>

    <form
      @submit.prevent="handleSettings()"
      class="flex flex-col gap-4"
      v-if="smtp"
    >
      <section
        class="flex flex-col p-4 space-y-4 bg-white shadow-md shadow-gray-200 rounded-lg"
      >
        <h3 class="text-2xl font-bold leading-[30px];">{{ t("settings.smtp.description") }}</h3>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <VaInput
            v-model="smtp.MAIL_HOST"
            class="mb-6"
            immediate-validation
            :error="errors?.MAIL_HOST?.[0] !== undefined"
            :error-messages="errors?.MAIL_HOST?.[0]"
            :label="t('settings.smtp.mail_host')"
          />

          <VaInput
            v-model="smtp.MAIL_PORT"
            class="mb-6"
            immediate-validation
            :error="errors?.MAIL_PORT?.[0] != undefined"
            :error-messages="errors?.MAIL_PORT?.[0]"
            :label="t('settings.smtp.mail_port')"
          />

          <VaInput
            v-model="smtp.MAIL_USERNAME"
            class="mb-6"
            immediate-validation
            :error="errors?.MAIL_USERNAME?.[0] !== undefined"
            :error-messages="errors?.MAIL_USERNAME?.[0]"
            :label="t('settings.smtp.mail_username')"
          />


          <VaValue v-slot="isPasswordVisible" :default-value="false">
            <VaInput
            

              class="w-full"
              v-model="smtp.MAIL_PASSWORD"
              :type="isPasswordVisible.value ? 'text' : 'password'"
              :label="t('settings.smtp.mail_password')"

              :error="errors?.MAIL_PASSWORD?.[0] !== undefined"
              :error-messages="errors?.MAIL_PASSWORD?.[0]"
              @click-append-inner="
                isPasswordVisible.value = !isPasswordVisible.value
              "
            >
              <template #appendInner>
                <VaIcon
                  :name="
                    isPasswordVisible.value ? 'visibility_off' : 'visibility'
                  "
                  size="small"
                  color="primary"
                />
              </template>
            </VaInput>
          </VaValue>
          <VaSelect
            v-model="smtp.MAIL_ENCRYPTION"
            :label="t('settings.smtp.mail_encryption')"
            :error="errors?.MAIL_ENCRYPTION?.[0] !== undefined"
            :error-messages="errors?.MAIL_ENCRYPTION?.[0]"
            immediate-validation
            :value-by="(option) => option.value"

            :options="mailEncryptionOptions"
            :placeholder="t('common.select_an_option')"
          />

          <VaInput
            v-model="smtp.MAIL_FROM_ADDRESS"
            class="mb-6"
            immediate-validation
            :error="errors?.MAIL_FROM_ADDRESS?.[0] !== undefined"
            :error-messages="errors?.MAIL_FROM_ADDRESS?.[0]"
            :label="t('settings.smtp.mail_from_address')"
          />

          <VaInput
            v-model="smtp.MAIL_FROM_NAME"
            class="mb-6"
            immediate-validation
            :error="errors?.MAIL_FROM_NAME?.[0] !== undefined"
            :error-messages="errors?.MAIL_FROM_NAME?.[0]"
            :label="t('settings.smtp.mail_from_name')"
          />
        </div>
      </section>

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
            {{ t('common.save') }}
          </VaButton>
        </div>
      </section>
    </form>
  </main>

</template>

