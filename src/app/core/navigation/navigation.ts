/* eslint-disable */
import { FuseNavigationItem } from '@fuse/components/navigation'

export const defaultNavigation: FuseNavigationItem[] = [
  // Admin Management Group
  {
    id: 'admin-management',
    title: 'Admin Management',
    permissions: ['super', 'permission_view', 'role_view', 'admin_view'],
    type: 'group',
    icon: 'heroicons_outline:cog-6-tooth',
    children: [
      {
        id: 'admin-permission',
        title: 'permissions',
        permissions: ['super', 'permission_view'],
        type: 'basic',
        icon: 'heroicons_outline:key',
        link: '/admin-permission',
      },
      {
        id: 'admin-role',
        title: 'roles',
        permissions: ['super', 'role_view'],
        type: 'basic',
        icon: 'heroicons_outline:identification',
        link: '/admin-role',
      },
      {
        id: 'admin-user',
        title: 'admins',
        permissions: ['super', 'admin_view'],
        type: 'basic',
        icon: 'heroicons_outline:user-circle',
        link: '/admin-user',
      },
    ],
  },

  // System Settings Group
  {
    id: 'system-settings',
    title: 'System Settings',
    permissions: ['super', 'translation_view', 'premium_view', 'costum_ai_view'],
    type: 'group',
    icon: 'heroicons_outline:cog-8-tooth',
    children: [
      {
        id: 'translation',
        title: 'translations',
        permissions: ['super', 'translation_view'],
        type: 'basic',
        icon: 'heroicons_outline:language',
        link: '/translation',
      },
      {
        id: 'sp-premium-plan',
        title: 'sp-premium-plan',
        permissions: ['super', 'premium_view'],
        type: 'basic',
        icon: 'heroicons_outline:currency-dollar',
        link: '/sp-premium-plan',
      },
      {
        id: 'costum-ai',
        title: 'costum-ai-materials',
        permissions: ['super', 'costum_ai_view'],
        type: 'basic',
        icon: 'book',
        link: '/costum-ai',
      },
    ],
  },

  // Location Management Group
  {
    id: 'location-management',
    title: 'Location Management',
    permissions: ['super', 'region_view', 'district_view'],
    type: 'group',
    icon: 'heroicons_outline:map',
    children: [
      {
        id: 'sp-region',
        title: 'sp-region',
        permissions: ['super', 'region_view'],
        type: 'basic',
        icon: 'heroicons_outline:globe-alt',
        link: '/sp-region',
      },
      {
        id: 'sp-district',
        title: 'sp-district',
        permissions: ['super', 'district_view'],
        type: 'basic',
        icon: 'heroicons_outline:map-pin',
        link: '/sp-district',
      },
    ],
  },

  // Content Management Group
  {
    id: 'content-management',
    title: 'Content Management',
    permissions: ['super', 'links_view', 'news_view', 'news_category_view'],
    type: 'group',
    icon: 'heroicons_outline:document-text',
    children: [
      {
        id: 'sp-links',
        title: 'sp-links',
        permissions: ['super', 'links_view'],
        type: 'basic',
        icon: 'heroicons_outline:link',
        link: '/sp-links',
      },
      {
        id: 'sp-news',
        title: 'sp-news',
        permissions: ['super', 'news_view'],
        type: 'basic',
        icon: 'heroicons_outline:newspaper',
        link: '/sp-news',
      },
      {
        id: 'sp-news-category',
        title: 'sp-news-category',
        permissions: ['super', 'news_category_view'],
        type: 'basic',
        icon: 'heroicons_outline:rectangle-group',
        link: '/sp-news-category',
      },
    ],
  },

  // Legal Services Group
  {
    id: 'legal-services',
    title: 'Legal Services',
    permissions: ['super', 'sp_advice_category_view', 'sp_advice_service_view'],
    type: 'group',
    icon: 'heroicons_outline:scale',
    children: [
      {
        id: 'sp-advice-category',
        title: 'Advice Categories',
        permissions: ['super', 'sp_advice_category_view'],
        type: 'basic',
        icon: 'heroicons_outline:folder-open',
        link: '/sp-advice-category',
      },
      {
        id: 'sp-advice-service',
        title: 'Advice Services',
        permissions: ['super', 'sp_advice_service_view'],
        type: 'basic',
        icon: 'heroicons_outline:briefcase',
        link: '/sp-advice-service',
      },
    ],
  },

  // Document Management Group
  {
    id: 'document-management',
    title: 'Document Management',
    permissions: ['super', 'sp_document_category_view', 'sp_document_view'],
    type: 'group',
    icon: 'heroicons_outline:folder',
    children: [
      {
        id: 'sp-document-category',
        title: 'Document Categories',
        permissions: ['super', 'sp_document_category_view'],
        type: 'basic',
        icon: 'heroicons_outline:folder-plus',
        link: '/sp-document-category',
      },
      {
        id: 'sp-document',
        title: 'Documents',
        permissions: ['super', 'sp_document_view'],
        type: 'basic',
        icon: 'heroicons_outline:document-duplicate',
        link: '/sp-document',
      },
    ],
  },

  {
    id: 'client-management',
    title: 'Client Management',
    permissions: ['super', 'client_user_view', 'client_offer_view'],
    type: 'group',
    icon: 'heroicons_outline:folder',
    children: [
      {
        id: 'client-user',
        title: 'Foydalanuvchilar',
        permissions: ['super', 'client_user_view'],
        type: 'basic',
        icon: 'heroicons_outline:folder-plus',
        link: '/client-user',
      },
      {
        id: 'client-offer',
        title: 'Foydalanuvchi fakliflari',
        permissions: ['super', 'client_offer_view'],
        type: 'basic',
        icon: 'heroicons_outline:document-duplicate',
        link: '/client-offer',
      },
    ],
  },
  {
    id: 'monitoring',
    title: 'Monitoring',
    permissions: ['super', 'event_history_view', 'transactions_view'],
    type: 'group',
    icon: 'heroicons_outline:chart-bar',
    children: [
      {
        id: 'server-event-history',
        title: 'Server Event History',
        permissions: ['super', 'event_history_view'],
        type: 'basic',
        icon: 'heroicons_outline:clock',
        link: '/server-event-history',
      },
      {
        id: 'transactions',
        title: 'Transactions',
        permissions: ['super', 'transactions_view'],
        type: 'basic',
        icon: 'heroicons_outline:credit-card',
        link: '/transactions',
      },
    ],
  },
]
