<template>
  <VaNavbar class="py-2 h-16">
    <template #left>
      <div class="flex items-center gap-2">
        <Transition name="icon-fade" mode="out-in">
          <VaIcon
            color="primary"
            :name="isSidebarMinimized ? 'menu' : 'close'"
            size="24px"
            style="margin-top: 3px"
            @click="isSidebarMinimized = !isSidebarMinimized"
          />
        </Transition>

        <RouterLink to="/admin" aria-label="Visit home page">
          Admin
        </RouterLink>
      </div>
    </template>

    <template #right>
        <AppNavbarActions></AppNavbarActions>
      <!-- <VaDropdown v-model="isShown" class="profile-dropdown" stick-to-edges>
        <template #anchor>
          <VaAvatar> J.K. </VaAvatar>
        </template>

        <VaDropdownContent
          class="profile-dropdown__content md:w-60 px-0 py-4 w-full"
        >
          <VaList v-for="group in options" :key="group.name">
            <header
              v-if="group.name"
              class="uppercase text-[var(--va-secondary)] opacity-80 font-bold text-xs px-4"
            >
              {{ t(`user.${group.name}`) }}
            </header>

            <VaListItem
              v-for="item in group.list"
              :key="item.name"
              class="menu-item px-4 text-base cursor-pointer h-8 hover:bg-gray-100"
              v-bind="resolveLinkAttribute(item)"
            >

              <VaIcon :name="item.icon" class="pr-1 m-0 " color="secondary" />
              {{ t(`user.${item.name}`) }}
            </VaListItem>
            <VaListSeparator v-if="group.separator" class="mx-3 my-2" />
          </VaList>
        </VaDropdownContent>
      </VaDropdown> -->
     
    </template>
  </VaNavbar>
</template>
<script lang="ts" setup>
import AppNavbarActions from "./components/AppNavbarActions";

const GlobalStore = useGlobalStore();

const { isSidebarMinimized } = storeToRefs(GlobalStore);

const toggleSidebars = () => {
  GlobalStore.toggleSidebar();
};


// import { useColors } from "vuestic-ui";

// const { colors, setHSLAColor } = useColors();
// const hoverColor = computed(() => setHSLAColor(colors.focus, { a: 0.1 }));

// const { t } = useI18n();

// type ProfileListItem = {
//   name: string;
//   to?: string;
//   href?: string;
//   icon: string;
// };

// type ProfileOptions = {
//   name: string;
//   separator: boolean;
//   list: ProfileListItem[];
// };

// const options = ref([
//   {
//     name: "account",
//     separator: true,
//     list: [
//       {
//         name: "profile",
//         to: "index",
//         icon: "account_circle",
//       },
//       {
//         name: "settings",
//         to: "admin",
//         icon: "settings",
//       },
     
//     ],
//   },
  
//   {
//     name: "logout",
//     separator: false,
//     list: [
//       {
//         name: "logout",
//         to: "index",
//         icon: "logout",
//       },
//     ],
//   },
// ]);

// const isShown = ref(false);

// const resolveLinkAttribute = (item: ProfileListItem) => {
//     console.log( item.to
//       ? { to: { name: item.to } }
//       : item.href
//       ? { href: item.href, target: "_blank" }
//       : {})
//     return //{ to: { name: item.to } }//{ href: item.href, target: "_blank" }
//     item.to
//       ? { to: { name: item.to } }
//       : item.href
//       ? { href: item.href, target: "_blank" }
//       : {};
// };
</script>
<style>
.va-navbar {
  --va-navbar-padding-y: 0 !important;
  --va-navbar-height: 0;
}
</style>
