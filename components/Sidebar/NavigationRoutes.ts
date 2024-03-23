export interface INavigationRoute {
  name: string
  displayName: string
  meta: { icon: string }
  children?: INavigationRoute[]
}

export default {
  root: {
    name: '/',
    displayName: 'navigationRoutes.home',
  },
  routes: [

    {
      name: '/admin',
      displayName: 'menu.dashboard',
      meta: {
        icon: 'dashboard',
      },
    },
    {
      name: '/admin/users',
      displayName: 'menu.users',
      meta: {
        icon: 'group',
      },
    },
 
    {
      name: '/admin/settings',
      displayName: 'menu.settings',
      meta: {
        icon: 'settings',
      },
      children: [
        {
          name: '/admin/settings/general',
          displayName: 'menu.general',
        },
        {
          name: '/admin/settings/smtp',
          displayName: 'menu.smtp',
        },
        {
          name: '/admin/settings/payment',
          displayName: 'menu.payment',
        },
        {
          name: '/admin/settings/frontend',
          displayName: 'menu.frontend',
        },
       
      ],
    },
    // {
    //   name: '/auth',
    //   displayName: 'menu.auth',
    //   meta: {
    //     icon: 'login',
    //   },
    //   children: [
    //     {
    //       name: 'login',
    //       displayName: 'menu.login',
    //     },
    //     {
    //       name: 'signup',
    //       displayName: 'menu.signup',
    //     },
    //     {
    //       name: 'recover-password',
    //       displayName: 'menu.recover-password',
    //     },
    //   ],
    // },

    // {
    //   name: 'faq',
    //   displayName: 'menu.faq',
    //   meta: {
    //     icon: 'quiz',
    //   },
    // },
    // {
    //   name: '404',
    //   displayName: 'menu.404',
    //   meta: {
    //     icon: 'quiz',
    //   },
    // },
    // {
    //   name: 'preferences',
    //   displayName: 'menu.preferences',
    //   meta: {
    //     icon: 'manage_accounts',
    //   },
    // },
    // {
    //   name: 'settings',
    //   displayName: 'menu.settings',
    //   meta: {
    //     icon: 'settings',
    //   },
    // },
  ] as INavigationRoute[],
}
