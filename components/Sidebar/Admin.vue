<template>
  <VaSidebar v-model="isSidebarMinimized"  :color="color" minimized-width="0">
    <VaAccordion v-model="value" multiple>
        
      <VaCollapse v-for="(route, index) in navigationRoutes.routes" :key="index">
        

        <template #header="{ value: isCollapsed }">
          <VaSidebarItem
          
          
          :to="route.children ? undefined :  route.name "

            :active="routeHasActiveChild(route)"
            :active-color="activeColor"
            :text-color="textColor(route)"

            :aria-label="`${route.children ? 'Open category ' : 'Visit'} ${$t(route.displayName)}`"
            role="button"
            hover-opacity="0.10"

          >
            <VaSidebarItemContent class="py-3 pr-2 pl-4">
              <VaIcon

                v-if="route.meta.icon"
                aria-hidden="true"
                :name="route.meta.icon"
                size="20px"
                :color="iconColor(route)"

              />
              <VaSidebarItemTitle class="flex justify-between items-center leading-5 font-semibold">
                {{ $t(route.displayName) }}
                <VaIcon v-if="route.children" :name="arrowDirection(isCollapsed)" size="20px" />

              </VaSidebarItemTitle>
            </VaSidebarItemContent>
          </VaSidebarItem>
        </template>
        <template #body>

          <div v-for="(childRoute, index2) in route.children" :key="index2">
            <VaSidebarItem

            :to="childRoute.name"

              :active="isActiveChildRoute(childRoute)"
              :active-color="activeColor"
              :text-color="textColor(childRoute)"
              :aria-label="`Visit ${$t(route.displayName)}`"
              hover-opacity="0.10"
            >
              <VaSidebarItemContent class="py-3 pr-2 pl-11">
                <VaSidebarItemTitle class="leading-5 font-semibold">
                  {{ $t(childRoute.displayName) }}
                </VaSidebarItemTitle>
              </VaSidebarItemContent>
            </VaSidebarItem>
          </div>
        </template>
      </VaCollapse>
    </VaAccordion>
  </VaSidebar>
</template>
<script lang="ts" setup>
const route = useRoute()

import navigationRoutes, { type INavigationRoute } from './NavigationRoutes'
const { getColor, colorToRgba } = useColors()

const GlobalStore = useGlobalStore()

const { isSidebarMinimized } = storeToRefs(GlobalStore)



const isActiveChildRoute = (child: INavigationRoute) => route.name === child.name

const routeHasActiveChild = (section: any) => {
    
  if (!section.children) {
    // return {}
    return route.path.endsWith(`${section.name}`)
  }
//   else{
    console.log(section.children.some(({ name }) => route.path.endsWith(`${name}`)))
  return section.children.some(({ name }) => route.path.endsWith(`${name}`))
//   }


}


const setActiveExpand = () =>
  (value.value = navigationRoutes.routes.map((route: INavigationRoute) => routeHasActiveChild(route)))

  const color = computed(() => getColor('background-secondary'))
    const activeColor = computed(() => colorToRgba(getColor('focus'), 0.1))

    const iconColor = (route: INavigationRoute) => (routeHasActiveChild(route) ? 'primary' : 'secondary')
    const textColor = (route: INavigationRoute) => (routeHasActiveChild(route) ? 'primary' : 'textPrimary')
    const arrowDirection = (state: boolean) => (state ? 'va-arrow-up' : 'va-arrow-down')


</script>