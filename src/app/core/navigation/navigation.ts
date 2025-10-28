/* eslint-disable */
import { FuseNavigationItem } from '@fuse/components/navigation'

export const defaultNavigation: FuseNavigationItem[] = [
  // Admin Management Group
  {
    id: 'admin-management',
    title: 'admin.navigation.groups.adminManagement',
    permissions: ['super', 'permission_view', 'role_view', 'admin_view'],
    type: 'group',
    icon: 'heroicons_outline:cog-6-tooth',
    children: [
      {
        id: 'admin-permission',
        title: 'admin.permission.title',
        permissions: ['super', 'permission_view'],
        type: 'basic',
        icon: 'heroicons_outline:key',
        link: '/admin-permission',
      },
      {
        id: 'admin-role',
        title: 'admin.role.title',
        permissions: ['super', 'role_view'],
        type: 'basic',
        icon: 'heroicons_outline:identification',
        link: '/admin-role',
      },
      {
        id: 'admin-user',
        title: 'admin.user.title',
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
    title: 'admin.navigation.groups.systemSettings',
    permissions: ['super', 'translation_view', 'premium_view', 'costum_ai_view'],
    type: 'group',
    icon: 'heroicons_outline:cog-8-tooth',
    children: [
      {
        id: 'translation',
        title: 'admin.translations.title',
        permissions: ['super', 'translation_view'],
        type: 'basic',
        icon: 'heroicons_outline:language',
        link: '/translation',
      },
      {
        id: 'sp-premium-plan',
        title: 'admin.spPremiumPlan.title',
        permissions: ['super', 'premium_view'],
        type: 'basic',
        icon: 'heroicons_outline:currency-dollar',
        link: '/sp-premium-plan',
      },
      {
        id: 'costum-ai',
        title: 'admin.customAiKnowledge.title',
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
    title: 'admin.navigation.groups.locationManagement',
    permissions: ['super', 'region_view', 'district_view'],
    type: 'group',
    icon: 'heroicons_outline:map',
    children: [
      {
        id: 'sp-region',
        title: 'admin.spRegion.title',
        permissions: ['super', 'region_view'],
        type: 'basic',
        icon: 'heroicons_outline:globe-alt',
        link: '/sp-region',
      },
      {
        id: 'sp-district',
        title: 'admin.spDistrict.title',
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
    title: 'admin.navigation.groups.contentManagement',
    permissions: ['super', 'links_view', 'news_view', 'news_category_view'],
    type: 'group',
    icon: 'heroicons_outline:document-text',
    children: [
      {
        id: 'sp-links',
        title: 'admin.spLinks.title',
        permissions: ['super', 'links_view'],
        type: 'basic',
        icon: 'heroicons_outline:link',
        link: '/sp-links',
      },
      {
        id: 'sp-news',
        title: 'admin.spNews.title',
        permissions: ['super', 'news_view'],
        type: 'basic',
        icon: 'heroicons_outline:newspaper',
        link: '/sp-news',
      },
      {
        id: 'sp-news-category',
        title: 'admin.spNewsCategory.title',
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
    title: 'admin.navigation.groups.legalServices',
    permissions: ['super', 'sp_advice_category_view', 'sp_advice_service_view'],
    type: 'group',
    icon: 'heroicons_outline:scale',
    children: [
      {
        id: 'sp-advice-category',
        title: 'admin.spAdviceCategory.title',
        permissions: ['super', 'sp_advice_category_view'],
        type: 'basic',
        icon: 'heroicons_outline:folder-open',
        link: '/sp-advice-category',
      },
      {
        id: 'sp-advice-service',
        title: 'admin.spAdviceService.title',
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
    title: 'admin.navigation.groups.documentManagement',
    permissions: ['super', 'sp_document_category_view', 'sp_document_view'],
    type: 'group',
    icon: 'heroicons_outline:folder',
    children: [
      {
        id: 'sp-document-category',
        title: 'admin.spDocumentCategory.title',
        permissions: ['super', 'sp_document_category_view'],
        type: 'basic',
        icon: 'heroicons_outline:folder-plus',
        link: '/sp-document-category',
      },
      {
        id: 'sp-document',
        title: 'admin.spDocument.title',
        permissions: ['super', 'sp_document_view'],
        type: 'basic',
        icon: 'heroicons_outline:document-duplicate',
        link: '/sp-document',
      },
    ],
  },

  {
    id: 'client-management',
    title: 'admin.navigation.groups.clientManagement',
    permissions: ['super', 'client_user_view', 'client_offer_view', 'client_poster_view'],
    type: 'group',
    icon: 'heroicons_outline:folder',
    children: [
      {
        id: 'client-user',
        title: 'admin.clientUser.title',
        permissions: ['super', 'client_user_view'],
        type: 'basic',
        icon: 'heroicons_outline:folder-plus',
        link: '/client-user',
      },
      {
        id: 'client-offer',
        title: 'admin.clientOffer.title',
        permissions: ['super', 'client_offer_view'],
        type: 'basic',
        icon: 'heroicons_outline:document-duplicate',
        link: '/client-offer',
      },
      {
        id: 'client-poster',
        title: 'admin.clientPoster.title',
        permissions: ['super', 'client_poster_view'],
        type: 'basic',
        icon: 'heroicons_outline:megaphone',
        link: '/client-poster',
      },
    ],
  },
  {
    id: 'monitoring',
    title: 'admin.navigation.groups.monitoring',
    permissions: ['super', 'event_history_view', 'transactions_view'],
    type: 'group',
    icon: 'heroicons_outline:chart-bar',
    children: [
      {
        id: 'server-event-history',
        title: 'admin.serverEventHistory.title',
        permissions: ['super', 'event_history_view'],
        type: 'basic',
        icon: 'heroicons_outline:clock',
        link: '/server-event-history',
      },
      {
        id: 'transactions',
        title: 'admin.transactions.title',
        permissions: ['super', 'transactions_view'],
        type: 'basic',
        icon: 'heroicons_outline:credit-card',
        link: '/transactions',
      },
    ],
  },
]
