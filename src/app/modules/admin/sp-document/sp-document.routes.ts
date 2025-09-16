import { Routes } from '@angular/router'
import { SpDocumentComponent } from './sp-document.component'
import { SpDocumentFormComponent } from './sp-document-form/sp-document-form.component'

export default [
  {
    path: '',
    component: SpDocumentComponent,
  },
  {
    path: 'add',
    component: SpDocumentFormComponent,
  },
  {
    path: 'update/:id',
    component: SpDocumentFormComponent,
  },
] as Routes
