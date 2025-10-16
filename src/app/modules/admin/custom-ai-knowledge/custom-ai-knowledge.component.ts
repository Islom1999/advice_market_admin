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
      [title]="'Costum AI Documents royhati'"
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

  columns: IColumn[] = [
    {
      field: 'title',
      header: 'Nomi',
    },
    {
      field: 'language',
      header: 'Til',
    },
    {
      field: 'original_filename',
      header: 'original_filename',
    },
    {
      field: 'mime_type',
      header: 'mime_type',
    },
    {
      field: 'file_size',
      header: 'file_size',
    },
    {
      field: 'chunk_count',
      header: 'chunk_count',
    },
    {
      field: 'updated_at',
      header: 'updated_at',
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
