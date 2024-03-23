<script lang="ts" setup>
import {validators} from "@/services/utils";

import { useColors } from 'vuestic-ui'

const { applyPreset, currentPresetName, presets, colors } = useColors()

const theme = computed({
  get() {
    return currentPresetName.value
  },
  set(value) {
    applyPreset(value)
    colors.primary = "#ef476f"
  },
})



const options = [
  { label: 'buttonSelect.dark'  , value: 'dark' },
  { label: 'buttonSelect.light', value: 'light' },
]

definePageMeta({
  middleware: ["guest"],
  layout: "auth",
});

interface Form {
  email: string;
  password: string;
  remember: boolean;
}

const form = ref<Form>({
  email: "",
  password: "",
  remember: false,
});

interface Errors {
  email?: string;
  password?: string;
}

const processing = ref<boolean>(false);
const errors = ref<Errors>({});
const status = ref<string | null>(null);

const route = useRoute();

watchEffect(() => {
  if (route.query.reset && route.query.reset?.length > 0) {
    status.value = atob(route.query?.reset as string);
  } else {
    status.value = null;
  }
});

const { login, isLoggedIn } = useAuthStore();

const handleLogin = async () => {
  processing.value = true;
  errors.value = {};

  if (isLoggedIn) {
    return navigateTo("/dashboard");
  }

  const { error } = await login(form.value);

  errors.value = error.value?.data?.errors ?? {};
  processing.value = false;

  if (!error.value) {
    return navigateTo("/dashboard");
  }
};
</script>

<template>
  <Head>
    <title>Log in</title>
  </Head>



  <div
    class="flex flex-1 w-full flex-col items-center justify-center px-10 relative"
  >
    <div
      class="flex flex-col lg:hidden justify-between items-center w-full py-4"
    >
      <div class="flex items-center justify-start space-x-3">
        <span class="bg-black rounded-full w-6 h-6"></span>
        <a href="#" class="font-medium text-lg">Canvas </a>
      </div>
      <div class="flex items-center space-x-2">
        <span>{{ $t("Not a member?") }} </span>
        <a href="" class="underline font-medium text-[#070eff]">
          {{ $t("Sign up now") }}
        </a>
      </div>
    </div>
    <!-- Login box -->

    <div class="flex flex-1 flex-col justify-center space-y-5 max-w-md">
      <div class="flex flex-col space-y-2 text-center">
        <h2 class="text-3xl md:text-4xl font-bold">
          {{ $t("Sign in to account") }}
        </h2>
        <p class="text-md md:text-xl">
          {{ $t("Use your email or another service to continue with!") }}
        </p>
      </div>

    

      <form @submit.prevent="handleLogin()">
        <div class="w-full">
          <VaInput
            class="w-full"
            v-model="form.email"
            label="Email"
            type="email"

            name="email"

            :error="errors?.email?.[0] !== undefined"
            :error-messages="errors?.email?.[0]"

          />

          <!-- <WidgetsInputLabel for="email" value="Email" />
          <WidgetsTextInput id="email" type="email"  v-model="form.email" required autofocus
            autocomplete="username" />

          <WidgetsInputError class="mt-2" :message="errors?.email?.[0]" /> -->
        </div>

        <div class="mt-4">
          <VaValue v-slot="isPasswordVisible" :default-value="false">
            <VaInput
            

              class="w-full"
              v-model="form.password"
              :type="isPasswordVisible.value ? 'text' : 'password'"
              label="Password"
              name="password"
              :error="errors?.password?.[0] !== undefined"
              :error-messages="errors?.password?.[0]"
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

          <!--           
          <WidgetsInputLabel for="password" value="Password" />

          <WidgetsTextInput id="password" type="password" v-model="form.password" required
            autocomplete="current-password" />

          <WidgetsInputError class="mt-2" :message="errors?.password?.[0]" /> -->
        </div>

        <div class=" mt-4 flex items-top justify-between">
          <!-- <label class="flex items-center"> -->
          <VaCheckbox
            v-model="form.remember"
            class="mb-6"
            label="Remember me"
          />

          <NuxtLink
            to="/forgot-password"
            class="underline text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-gray-800"
          >
            Forgot your password?
          </NuxtLink>
          <!-- <WidgetsCheckbox name="remember" v-model:checked="form.remember" />
            <span class="ml-2 text-sm text-gray-600 dark:text-gray-400"
              >Remember me</span
            >
          </label> -->
        </div>

        <div class="flex items-center ">
          <VaButton
            type="submit"
            class="w-full"
            :class="{ 'opacity-25': processing }"
            :disabled="processing"
            :loading="processing"
          >
            Log in
          </VaButton>


        </div>
      </form>

      <VaButtonToggle v-model="theme" color="background-element" border-color="background-element" :options="options" />

    </div>
  </div>
  
</template>
