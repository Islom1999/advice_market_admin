import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { MatDialog } from '@angular/material/dialog'
import { MaterialGridComponent, GridServiceMaterial, IColumn } from 'app/shared'
import { ISpDocumentCategory } from './common/sp-document-category.model'
import { SpDocumentCategoryGridService, SpDocumentCategoryService } from './common/sp-document-category.service'
import { SpDocumentCategoryFormComponent } from './sp-document-category-form/sp-document-category-form.component'

@Component({
  selector: 'app-sp-document-category',
  imports: [MaterialGridComponent],
  templateUrl: './sp-document-category.component.html',
  styleUrl: './sp-document-category.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    SpDocumentCategoryService,
    SpDocumentCategoryGridService,
    {
      provide: GridServiceMaterial,
      useExisting: SpDocumentCategoryGridService,
    },
  ],
})
export class SpDocumentCategoryComponent {
  private readonly gridService = inject(SpDocumentCategoryGridService)
  private readonly dialog = inject(MatDialog)

  readonly title = 'admin.spDocumentCategory.title'
  readonly columns: IColumn[] = [
    {
      field: 'name_uz',
      header: 'admin.spDocumentCategory.columns.nameUz',
      is_filter: true,
    },
    {
      field: 'name_kr',
      header: 'admin.spDocumentCategory.columns.nameKr',
      is_filter: true,
    },
    {
      field: 'name_ru',
      header: 'admin.spDocumentCategory.columns.nameRu',
      is_filter: true,
    },
  ]

  onClickAdd() {
    this.dialog
      .open(SpDocumentCategoryFormComponent, {
        data: {},
      })
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          this.gridService.onLoadPage(this.gridService.pageEvent)
        }
      })
  }

  onRowSelect(event: ISpDocumentCategory) {
    this.dialog
      .open(SpDocumentCategoryFormComponent, {
        data: { district: event },
      })
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          this.gridService.onLoadPage(this.gridService.pageEvent)
        }
      })
  }
}
