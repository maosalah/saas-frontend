<script lang="ts" setup>
import { tailwindcssSinglePaletteGenerator } from "@/lib/tailwindcss-palette-generator";
const route = useRoute();
const { init, config } = useAppStore();
const { user, logout } = useAuthStore();
</script>

<template>
  <Head>
    <Style>
      :root {

      {{
        tailwindcssSinglePaletteGenerator(
          config?.colorRegister ?? "#000000",
          "register-color"
        )
      }}
      {{
        tailwindcssSinglePaletteGenerator(
          config?.colorLogin ?? "#000000",
          "login-color"
        )
      }}
   
      }

      
    </Style>
  </Head>

  <div class="flex min-h-screen dark-mode">
    <!-- Sidebar -->
    <div class="flex flex-row w-full">
      <sidebar-Auth
        :page="
          route.fullPath.toLowerCase().includes('login') ? 'login' : 'register'
        "
        type="parma"
      >
      </sidebar-Auth>

      <!-- Container -->
      <div class="flex flex-row w-full">
        <!-- Page Content -->
      <client-only>
        <slot />
        </client-only>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
