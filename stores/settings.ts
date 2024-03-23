
interface Settings {
    general: General,
    frontend: Frontend,
   
}

interface SelectFrom{
    countries:any,
    languages:any,
    currencies:any,
}
 interface General {
    APP_NAME: string,
    APP_URL: string,
    GTM: string,
    GTM_ENABLED: string,
    TIME_ZONE: string,
    NOTIFICATION_PANEL: string,
    DEFAULT_LANGUAGE: string,
    DEFAULT_COUNTRY: string,
    DEFAULT_CURRENCY: string,
    GOOGLE_MAP_ENABLED: string,
    GOOGLE_MAP_API_KEY: string,
    GDPR: string,
    SUPPORT_EMAIL: string,
    SUPPORT_ENABLED: string,
    EMAIL_WEBSITE: string
}

interface Frontend{
    LOGO_PATH: any,
    FAV_PATH: any,
    SOCIAL_MEDIA_IMAGE_PATH: any,
    COLOR_PRIMARY: string,
    COLOR_SECONDARY: string,
    COLOR_ACCENT: string,
    COLOR_DARK: string,
    COLOR_LOGIN: string,
    COLOR_REGISTER: string,
    SITE_TITLE: string,
    SITE_DESCRIPTION: string,
    SITE_KEYWORDS: string,
    ALLOW_INDEX: string,
    ALLOW_FOLLOW: string,
    FACEBOOK_URL: string,
    TWITTER_URL: string,
    YOUTUBE_URL: string,
    LINKEDIN_URL: string,
    INSTAGRAM_URL: string,
    PINTEREST_URL: string,
    HEADER_MENU: string,
    PROFILE_MENU: string,
    FOOTER_MENU: string,
}

interface SMTP{
    MAIL_MAILER?: string,
    MAIL_HOST?: string,
    MAIL_PORT?: string,
    MAIL_USERNAME?: string,
    MAIL_PASSWORD?: string,
    MAIL_ENCRYPTION?: string,
    MAIL_FROM_ADDRESS?: string,
    MAIL_FROM_NAME?: string,
}



export const useSettingsStore = defineStore('settings', () => {
    const settings = ref<Settings | null>(null)
    const general = ref<General | null>(null)
    const frontend = ref<Frontend | null>(null)
    const smtp = ref<SMTP | null>(null)
    const selectFrom = ref<SelectFrom | null>(null)

    const csrf = () => useApiFetch('http://localhost:8000/sanctum/csrf-cookie')


    const saveSettingsGeneral =  async(category, data: General)=>{
      await csrf()

        const settingsResponse = await useApiFetch(`http://localhost:8000/api/settings/${category}`, {
            method: 'post',
            body: data,
          })
      
          console.log(settingsResponse, "sssss")

      
          return settingsResponse
    
    }
    const saveSettingsFrontend =  async( data: Frontend)=>{
        await csrf()
  
          const settingsResponse = await useApiFetch(`http://localhost:8000/api/settings/frontend`, {
              method: 'post',
              body: data,
            })
        
            return settingsResponse
      
      }

    const saveSettingsSMTP =  async( data: SMTP)=>{
        await csrf()
  
        console.log(data, "smtp")
        
          const settingsResponse = await useApiFetch(`http://localhost:8000/api/settings/SMTP`, {
              method: 'post',
              body: data,
            })
        
            return settingsResponse
      
      }  

    const fetchSettings = async (category) => {

        return await useApiFetch(`http://localhost:8000/api/settings/${category}`)
        // settings.value = data.value as Settings;
        // console.log(settings.value);
        // return data.value;
    }
    const fetchSettingsGeneral = async () => {

        const { data } = await fetchSettings('general') //await useApiFetch(`http://localhost:8000/api/settings/general`)
        general.value = data.value as General;
        return general.value;
    }

    const fetchSettingsFrontend = async () => {

        const { data } = await fetchSettings('frontend')
        console.log(data.value, "frontend")
        frontend.value = data.value as Frontend;
        return frontend.value;
    }

    const fetchSettingsSMTP = async () => {
            
            const { data } = await fetchSettings('SMTP')
            smtp.value = data.value as SMTP;
            return smtp.value;
        }   


    const fetchSettingsInit = async () => {

        const { data } = await useApiFetch(`http://localhost:8000/api/settings/getSettingsFormData`)
        selectFrom.value = data.value as General;
        return selectFrom.value;
    }


    return {
        settings,
        general,
        frontend,
        smtp,
        selectFrom,
        fetchSettings,
        fetchSettingsGeneral,
        fetchSettingsFrontend,
        fetchSettingsInit,
        fetchSettingsSMTP,
        saveSettingsGeneral,
        saveSettingsSMTP,
        saveSettingsFrontend
      }
    
})

