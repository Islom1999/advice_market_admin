import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { Router, ActivatedRoute } from '@angular/router'
import { GridServiceMaterial, IColumn, MaterialGridComponent } from 'app/shared'
import { IKnowledgeDocument } from './common/knowledge.model'
import { KnowledgeGridService } from './common/knowledge.service'

@Component({
  selector: 'app-custom-ai-knowledge',
  imports: [MaterialGridComponent],
  template: `
    <app-grid
      [title]="title"
      [columns]="columns"
      [showAddButton]="true"
      (onClickAdd)="onClickAdd($event)"
      (onRowSelect)="onRowSelect($event)"
    ></app-grid>
  `,
  styleUrl: './custom-ai-knowledge.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: GridServiceMaterial,
      useExisting: KnowledgeGridService,
    },
  ],
})
export class CustomAiKnowledgeComponent {
  private $serviceGrid = inject(KnowledgeGridService)
  private router = inject(Router)
  private route = inject(ActivatedRoute)

  readonly title = 'admin.customAiKnowledge.title'
  columns: IColumn[] = [
    {
      field: 'title',
      header: 'admin.customAiKnowledge.columns.title',
    },
    {
      field: 'language',
      header: 'admin.customAiKnowledge.columns.language',
    },
    {
      field: 'original_filename',
      header: 'admin.customAiKnowledge.columns.originalFilename',
    },
    {
      field: 'mime_type',
      header: 'admin.customAiKnowledge.columns.mimeType',
    },
    {
      field: 'file_size',
      header: 'admin.customAiKnowledge.columns.fileSize',
    },
    {
      field: 'chunk_count',
      header: 'admin.customAiKnowledge.columns.chunkCount',
    },
    {
      field: 'updated_at',
      header: 'admin.customAiKnowledge.columns.updatedAt',
      template: 'date',
    },
  ]

  onClickAdd(event: unknown) {
    this.router.navigate(['/costum-ai/add'])
  }

  onRowSelect(event: IKnowledgeDocument) {
    if (event?.id) {
      this.router.navigate(['/costum-ai/edit', event.id])
    }
  }
}
