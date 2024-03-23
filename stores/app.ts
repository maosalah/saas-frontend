
interface Init {
    config: Config
    locale: string
    direction: string
    languages: object
    code: number
}
    
interface Config {
    logo: string
    favicon: string
    appName: string
    primaryColor: string
    secondaryColor: string
    colorPrimary: string
    colorSecondary: string
    colorAccent: string
    colorLogin: string
    colorRegister: string
    colorGray: string
    siteTitle: string
    notificationPanel: boolean
}

export const useAppStore = defineStore('app', () => {
    const init = ref<Init | null>(null)
    const config = computed(() => init.value?.config)
    const locale = computed(() => init.value?.locale)
    const direction = computed(() => init.value?.direction)
    const languages = computed(() => init.value?.languages)
    const code = computed(() => init.value?.code)
    

    const fetchInit = async () => {
        const { data } = await useApiFetch('http://localhost:8000/api/init')
        init.value = data.value as Init
        return init.value
    }

    return {
        init,
        config,
        locale,
        direction,
        languages,
        

        fetchInit
      }
    
})

