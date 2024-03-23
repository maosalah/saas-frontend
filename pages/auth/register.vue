<script lang="ts" setup>
definePageMeta({
  middleware: ["guest"],
  layout: "auth",
});

interface Form {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

const form = ref<Form>({
  name: "",
  email: "",
  password: "",
  password_confirmation: "",
});

interface Errors {
  name?: string;
  email?: string;
  password?: string;
  password_confirmation?: string;
}

const processing = ref<boolean>(false);
const errors = ref<Errors>({});

const { register } = useAuthStore();

const handleRegister = async () => {
  processing.value = true;
  errors.value = {};

  const { error } = await register(form.value);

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

      <form @submit.prevent="handleRegister()">
        <div class="w-full">
          <VaInput
            class="w-full"
            v-model="form.name"
            label="Name"
            type="text"
            name="name"
            :error="errors?.name?.[0] !== undefined"
            :error-messages="errors?.name?.[0]"
          />

        </div>

        <div class="mt-4">
          <VaInput
            class="w-full"
            v-model="form.email"
            label="Email"
            type="email"
            name="email"
            :error="errors?.email?.[0] !== undefined"
            :error-messages="errors?.email?.[0]"
          />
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
        </div>
        <div class="mt-4">
          <VaValue v-slot="isPasswordVisible" :default-value="false">
            <VaInput
              class="w-full"
              v-model="form.password_confirmation"
              :type="isPasswordVisible.value ? 'text' : 'password'"
              label="Password"
              name="password"
              :error="errors?.password_confirmation?.[0] !== undefined"
              :error-messages="errors?.password_confirmation?.[0]"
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
        </div>

        <div class="flex items-center justify-between mt-4">
          <NuxtLink
            to="/auth/login"
            class="underline text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-gray-800"
          >
            Already registered?
          </NuxtLink>

          <VaButton
            type="submit"
            class="p-4"
            :class="{ 'opacity-25': processing }"
            :disabled="processing"
            :loading="processing"
          >
            Register
          </VaButton>
        </div>
      </form>
    </div>
  </div>
</template>
