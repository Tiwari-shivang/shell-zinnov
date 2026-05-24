'use client'

import { AppLayout, AppLayoutProps } from 'tiwari-shell'

type AppLayoutConfig = Omit<AppLayoutProps, 'children'>

const appLayoutProps: AppLayoutConfig = {
  header: {
    userName: 'Shivang',
    userImageSrc: 'https://ik.imagekit.io/r3grqaeps/user_profile_ico.svg',
    searchPlaceholder: 'Search',
    onSearchChange: (value) => console.log('Search:', value),
    onNotificationClick: () => console.log('Notifications clicked'),
    onProfileClick: () => console.log('Profile clicked'),
  },
  sidebar: {
    logoSrc: 'https://ik.imagekit.io/r3grqaeps/company_z_ico.svg',
    logoAlt: 'Company logo',
    navItems: [
      {
        label: 'Executive Summary',
        href: '/summary',
        icon: 'https://ik.imagekit.io/r3grqaeps/exec_summary_ico.svg',
        activeIcon: 'https://ik.imagekit.io/r3grqaeps/exec_summary_active_ico.svg',
      },
      {
        label: 'My Dashboard',
        href: '/',
        icon: 'https://ik.imagekit.io/r3grqaeps/dashboard_ico.svg',
        activeIcon: 'https://ik.imagekit.io/r3grqaeps/dashboard_active_ico.svg',
      },
      {
        label: 'Business Outcome',
        icon: 'https://ik.imagekit.io/r3grqaeps/buss_outcome_ico.svg',
        disabled: true,
      },
      {
        label: 'Finance',
        href: '/finance',
        icon: 'https://ik.imagekit.io/r3grqaeps/finance_ico.svg',
        activeIcon: 'https://ik.imagekit.io/r3grqaeps/finance_active_ico.svg',
        startsWith: ['/finance/'],
      },
      {
        label: 'Hiring',
        href: '/hiring',
        icon: 'https://ik.imagekit.io/r3grqaeps/hiring_ico.svg',
        activeIcon: 'https://ik.imagekit.io/r3grqaeps/hiring_active_ico.svg',
        startsWith: ['/hiring/'],
      },
      {
        label: 'Knowledge Transfer',
        icon: 'https://ik.imagekit.io/r3grqaeps/knw_transfer_ico.svg',
        disabled: true,
      },
      {
        label: 'Talent Management',
        icon: 'https://ik.imagekit.io/r3grqaeps/talent_man_ico.svg',
        disabled: true,
      },
      {
        label: 'Employer Branding',
        icon: 'https://ik.imagekit.io/r3grqaeps/employer_brand_ico.svg',
        disabled: true,
      },
    ],
  },
}

export default function ClientAppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppLayout header={appLayoutProps.header} sidebar={appLayoutProps.sidebar}>
      {children}
    </AppLayout>
  )
}
