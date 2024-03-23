<script lang="ts" setup>
definePageMeta({
  middleware: ["guest"],
  layout: "admin",
});

</script>
<template>
  <Head>
    <title>Dashboard</title>
  </Head>
  <main class="p-6">
<h3 class="va-h3">Dashboard</h3>

<cards-DataSection>

</cards-DataSection>
</main>
</template>

