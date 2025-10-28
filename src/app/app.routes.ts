import { Route } from '@angular/router'
import { initialDataResolver } from 'app/app.resolvers'
import { AuthGuard } from 'app/core/auth/guards/auth.guard'
import { NoAuthGuard } from 'app/core/auth/guards/noAuth.guard'
import { LayoutComponent } from 'app/layout/layout.component'

// @formatter:off
/* eslint-disable max-len */
/* eslint-disable @typescript-eslint/explicit-function-return-type */
export const appRoutes: Route[] = [
  { path: '', pathMatch: 'full', redirectTo: 'admin-user' },

  { path: 'signed-in-redirect', pathMatch: 'full', redirectTo: 'admin-user' },

  // Auth routes for guests
  {
    path: '',
    canActivate: [NoAuthGuard],
    canActivateChild: [NoAuthGuard],
    component: LayoutComponent,
    data: {
      layout: 'empty',
    },
    children: [
      {
        path: 'sign-in',
        loadChildren: () => import('app/modules/auth/sign-in/sign-in.routes'),
      },
    ],
  },

  // Auth routes for authenticated users
  {
    path: '',
    canActivate: [AuthGuard],
    canActivateChild: [AuthGuard],
    component: LayoutComponent,
    data: {
      layout: 'empty',
    },
    children: [
      {
        path: 'sign-out',
        loadChildren: () => import('app/modules/auth/sign-out/sign-out.routes'),
      },
      {
        path: 'unlock-session',
        loadChildren: () => import('app/modules/auth/unlock-session/unlock-session.routes'),
      },
    ],
  },

  // Landing routes
  {
    path: '',
    component: LayoutComponent,
    data: {
      layout: 'empty',
    },
    children: [
      // {
      //   path: 'home',
      //   loadChildren: () => import('app/modules/landing/home/home.routes'),
      // },
    ],
  },

  // Admin routes
  {
    path: '',
    canActivate: [AuthGuard],
    canActivateChild: [AuthGuard],
    component: LayoutComponent,
    resolve: {
      initialData: initialDataResolver,
    },
    children: [
      {
        path: 'admin-permission',
        loadChildren: () => import('app/modules/admin/admin-permission/admin-permission.routes'),
      },
      {
        path: 'admin-role',
        loadChildren: () => import('app/modules/admin/admin-role/admin-role.routes'),
      },
      {
        path: 'admin-user',
        loadChildren: () => import('app/modules/admin/admin-user/admin-user.routes'),
      },
      {
        path: 'translation',
        loadChildren: () => import('app/modules/admin/translations/translations.routes'),
      },
      {
        path: 'sp-premium-plan',
        loadChildren: () => import('app/modules/admin/sp-premium-plan/sp-premium-plan.routes'),
      },
      {
        path: 'sp-region',
        loadChildren: () => import('app/modules/admin/sp-region/sp-region.routes'),
      },
      {
        path: 'sp-district',
        loadChildren: () => import('app/modules/admin/sp-district/sp-district.routes'),
      },
      {
        path: 'sp-links',
        loadChildren: () => import('app/modules/admin/sp-links/sp-links.routes'),
      },
      {
        path: 'sp-news',
        loadChildren: () => import('app/modules/admin/sp-news/sp-news.routes'),
      },
      {
        path: 'sp-news-category',
        loadChildren: () => import('app/modules/admin/sp-news-category/sp-news-category.routes'),
      },
      {
        path: 'sp-advice-category',
        loadChildren: () =>
          import('app/modules/admin/sp-advice-category/sp-advice-category.routes'),
      },
      {
        path: 'sp-advice-service',
        loadChildren: () => import('app/modules/admin/sp-advice-service/sp-advice-service.routes'),
      },
      {
        path: 'sp-document-category',
        loadChildren: () =>
          import('app/modules/admin/sp-document-category/sp-document-category.routes'),
      },
      {
        path: 'sp-document',
        loadChildren: () => import('app/modules/admin/sp-document/sp-document.routes'),
      },
      {
        path: 'client-user',
        loadChildren: () => import('app/modules/admin/client-user/client-user.routes'),
      },
      {
        path: 'server-event-history',
        loadChildren: () =>
          import('app/modules/admin/server-event-history/server-event-history.routes'),
      },
      {
        path: 'transactions',
        loadChildren: () => import('app/modules/admin/transactions/transactions.routes'),
      },
      {
        path: 'client-offer',
        loadChildren: () => import('app/modules/admin/client-offer/client-offer.routes'),
      },
      {
        path: 'client-poster',
        loadChildren: () => import('app/modules/admin/client-poster/client-poster.routes'),
      },
      {
        path: 'costum-ai',
        loadChildren: () =>
          import('app/modules/admin/custom-ai-knowledge/custom-ai-knowledge.routes'),
      },
    ],
  },
]
