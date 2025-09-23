/* eslint-disable */
import { FuseNavigationItem } from '@fuse/components/navigation'

export const defaultNavigation: FuseNavigationItem[] = [
  // Admin Management Group
  {
    id: 'admin-management',
    title: 'Admin Management',
    type: 'group',
    icon: 'heroicons_outline:cog-6-tooth',
    children: [
      {
        id: 'admin-permission',
        title: 'Permissions',
        type: 'basic',
        icon: 'heroicons_outline:key',
        link: '/admin-permission',
      },
      {
        id: 'admin-role',
        title: 'Roles',
        type: 'basic',
        icon: 'heroicons_outline:identification',
        link: '/admin-role',
      },
      {
        id: 'admin-user',
        title: 'Admins',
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
    type: 'group',
    icon: 'heroicons_outline:cog-8-tooth',
    children: [
      {
        id: 'translation',
        title: 'Translations',
        type: 'basic',
        icon: 'heroicons_outline:language',
        link: '/translation',
      },
      {
        id: 'sp-premium-plan',
        title: 'Premium Plans',
        type: 'basic',
        icon: 'heroicons_outline:currency-dollar',
        link: '/sp-premium-plan',
      },
    ],
  },

  // Location Management Group
  {
    id: 'location-management',
    title: 'Location Management',
    type: 'group',
    icon: 'heroicons_outline:map',
    children: [
      {
        id: 'sp-region',
        title: 'Regions',
        type: 'basic',
        icon: 'heroicons_outline:globe-alt',
        link: '/sp-region',
      },
      {
        id: 'sp-district',
        title: 'Districts',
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
    type: 'group',
    icon: 'heroicons_outline:document-text',
    children: [
      {
        id: 'sp-links',
        title: 'Links',
        type: 'basic',
        icon: 'heroicons_outline:link',
        link: '/sp-links',
      },
      {
        id: 'sp-news',
        title: 'News',
        type: 'basic',
        icon: 'heroicons_outline:newspaper',
        link: '/sp-news',
      },
      {
        id: 'sp-news-category',
        title: 'News Categories',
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
    type: 'group',
    icon: 'heroicons_outline:scale',
    children: [
      {
        id: 'sp-advice-category',
        title: 'Advice Categories',
        type: 'basic',
        icon: 'heroicons_outline:folder-open',
        link: '/sp-advice-category',
      },
      {
        id: 'sp-advice-service',
        title: 'Advice Services',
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
    type: 'group',
    icon: 'heroicons_outline:folder',
    children: [
      {
        id: 'sp-document-category',
        title: 'Document Categories',
        type: 'basic',
        icon: 'heroicons_outline:folder-plus',
        link: '/sp-document-category',
      },
      {
        id: 'sp-document',
        title: 'Documents',
        type: 'basic',
        icon: 'heroicons_outline:document-duplicate',
        link: '/sp-document',
      },
    ],
  },

  {
    id: 'document-management',
    title: 'Client Management',
    type: 'group',
    icon: 'heroicons_outline:folder',
    children: [
      {
        id: 'client-user',
        title: 'Foydalanuvchilar',
        type: 'basic',
        icon: 'heroicons_outline:folder-plus',
        link: '/client-user',
      },
      {
        id: 'client-offer',
        title: 'Foydalanuvchi fakliflari',
        type: 'basic',
        icon: 'heroicons_outline:document-duplicate',
        link: '/client-offer',
      },
    ],
  },
]
