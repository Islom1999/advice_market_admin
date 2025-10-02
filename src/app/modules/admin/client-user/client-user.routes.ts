import { Routes } from '@angular/router'
import { ClientUserComponent } from './client-user.component'
import { ClientUserInfoComponent } from './client-user-info/client-user-info.component'

export default [
  {
    path: '',
    component: ClientUserComponent,
  },
  {
    path: ':id',
    component: ClientUserInfoComponent,
  },
] as Routes
