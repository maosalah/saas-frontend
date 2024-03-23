<template>

    <h1 class="text-red-500">{{ $t('user.language', { name: 'vue-i18n' }) }}</h1>
<div>
<div v-if="init">
    <sidebar-Auth :page="true?'login':'register'" type="parma" > </sidebar-Auth>



</div>
<br>
<!-- <div>
{{ tailwindcssPaletteGenerator('#d600e6') }}
</div>
<br> -->

{{ init }}
{{ config }}
</div>
</template>

<script lang="ts" setup>
import {tailwindcssSinglePaletteGenerator} from "../lib/tailwindcss-palette-generator"
definePageMeta({
  middleware: ["guest"],
  layout: "auth",
});
const {init, config  } = useAppStore()


</script>