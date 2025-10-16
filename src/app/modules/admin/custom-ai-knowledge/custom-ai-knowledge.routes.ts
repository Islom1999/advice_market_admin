import { Routes } from '@angular/router'
import { CustomAiKnowledgeComponent } from './custom-ai-knowledge.component'
import { KnowledgeUploadDialogComponent } from './knowledge-upload-dialog/knowledge-upload-dialog.component'

export default [
  {
    path: '',
    component: CustomAiKnowledgeComponent,
  },
  {
    path: 'add',
    component: KnowledgeUploadDialogComponent,
  },
  {
    path: 'edit/:id',
    component: KnowledgeUploadDialogComponent,
  },
] as Routes
