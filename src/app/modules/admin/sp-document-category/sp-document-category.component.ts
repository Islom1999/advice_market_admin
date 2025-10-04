import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { MatDialog } from '@angular/material/dialog'
import { MaterialGridComponent, GridServiceMaterial, IColumn } from 'app/shared'
import { ISpDocumentCategory } from './common/sp-document-category.model'
import {
  SpDocumentCategoryService,
  SpDocumentCategoryGridService,
} from './common/sp-document-category.service'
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
  private $service = inject(SpDocumentCategoryService)
  private $serviceGrid = inject(SpDocumentCategoryGridService)
  private dialog = inject(MatDialog)

  columns: IColumn[] = [
    {
      field: 'name_uz',
      header: 'name_uz',
      is_filter: true,
    },
    {
      field: 'name_kr',
      header: 'name_kr',
      is_filter: true,
    },
    {
      field: 'name_ru',
      header: 'name_ru',
      is_filter: true,
    },
  ]

  onClickAdd(event: any) {
    this.dialog
      .open(SpDocumentCategoryFormComponent, {
        data: {},
      })
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          this.$serviceGrid.onLoadPage(this.$serviceGrid.pageEvent)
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
          this.$serviceGrid.onLoadPage(this.$serviceGrid.pageEvent)
        }
      })
  }
}
