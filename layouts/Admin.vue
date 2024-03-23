<template>
  <VaLayout class="h-screen" :left="{ absolute: breakpoints.smDown }">
    <template #top>
      <navbar-admin></navbar-admin>
    </template>

    <template #left>
      <sidebar-admin></sidebar-admin>
    </template>

    <template #content>
      <main class="h-full overflow-scroll p-4">
        <template>

          <VaBreadcrumbs>
            <VaBreadcrumbsItem :label="t('menu.home')" to="/admin" />
            <VaBreadcrumbsItem v-if="items.length===0" :label="t('menu.dashboard')" />

            <VaBreadcrumbsItem
              v-for="item in items"
              :key="item.label"
              :label="t(item.label)"
              :to="item.to"
            />
          </VaBreadcrumbs>
        </template>
        <slot />
      </main>
    </template>
  </VaLayout>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { useBreakpoint } from "vuestic-ui";
import NavigationRoutes from '@/components/sidebar/NavigationRoutes'

const route = useRoute();
const { t } = useI18n();

type BreadcrumbNavigationItem = {
  label: string;
  to: string;
  hasChildren: boolean;
};


const items = computed(() => {
  const result: { label: string; to: string; hasChildren: boolean }[] = [];

  let fullPath = "/";

  route.fullPath.split("/").forEach((element) => {
    if (element && element != "admin") 
    {
      fullPath += element + "/";
      result.push({
        label: t("menu."+element),
        to: "",
        hasChildren: route.children && route.children.length > 0,
      });
    }
  });

  return result;
});

const showSidebar = ref(true);

const breakpoints = useBreakpoint();
</script>
<style scoped>
.va-breadcrumb-item{
    text-transform: capitalize;
}
</style>
