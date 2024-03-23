<template>

  <div
    class="sidebar hidden lg:flex flex-col justify-between lg:p-8 xl:p-12 lg:max-w-sm xl:max-w-lg " :class="page=='login'?'bg-gradient-to-br from-login-500 to-login-400 ':'bg-gradient-to-br from-register-500 to-register-400 '"
  >
    <div class="flex items-center justify-start space-x-3" >
      <img :src="config.logo" class="w-20" alt="">
    </div>

    <div class="space-y-5">
      <h1 class="lg:text-3xl xl:text-5xl xl:leading-snug font-extrabold">
        {{
          $t(
            texts[page].main
          )
        }}
      </h1>
      <p class="text-lg">{{ $t(texts[page].sub) }}</p>
      <client-only>

      <VaButton 
            :href="page=='login'?'/auth/register':'/auth/login'"
            class="p-4"
          >
          {{$t(texts[page].link)}}
                  </VaButton>
                </client-only>
     
    </div>
    <p class="font-medium">© {{ config.appName }} {{ new Date().getFullYear() }}</p>
  </div>
</template>
<script lang="ts" setup>
import { defineProps } from "vue";

const texts = {
  login: {
    main:"Unlock a world of new experiences! Create an account and embark on an adventure like never before.",
    sub:"You do have an account?",
    link:"Sign In account here"
  },
  register: {
    main:"Enter your account and discover new experiences",
    sub:"You do not have an account?",
    link:"Create account here"
  },
  restPassword: {
    main:"Enter your account and discover new experiences",
    sub:"You do not have an account?",
    link:"Create account here"
  }
};
const {init, config  } = useAppStore()

const props = defineProps({
  page: {
    type: String,
    default: "login",
  }
});
</script>

<style>
.sidebar {
  background-image: radial-gradient(
      circle at 85% 1%,
      hsla(190, 0%, 93%, 0.05) 0%,
      hsla(190, 0%, 93%, 0.05) 96%,
      transparent 96%,
      transparent 100%
    ),
    radial-gradient(
      circle at 14% 15%,
      hsla(190, 0%, 93%, 0.05) 0%,
      hsla(190, 0%, 93%, 0.05) 1%,
      transparent 1%,
      transparent 100%
    ),
    radial-gradient(
      circle at 60% 90%,
      hsla(190, 0%, 93%, 0.05) 0%,
      hsla(190, 0%, 93%, 0.05) 20%,
      transparent 20%,
      transparent 100%
    ),
    radial-gradient(
      circle at 79% 7%,
      hsla(190, 0%, 93%, 0.05) 0%,
      hsla(190, 0%, 93%, 0.05) 78%,
      transparent 78%,
      transparent 100%
    ),
    radial-gradient(
      circle at 55% 65%,
      hsla(190, 0%, 93%, 0.05) 0%,
      hsla(190, 0%, 93%, 0.05) 52%,
      transparent 52%,
      transparent 100%
    ),
    
}
</style>
