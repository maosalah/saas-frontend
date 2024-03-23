export default defineNuxtRouteMiddleware(async (to, from) => {
    
// check stores app state init value if not call fetchInit

    const { fetchInit, init } = useAppStore()
    if (!init) {
        await fetchInit();
    }
    
})
