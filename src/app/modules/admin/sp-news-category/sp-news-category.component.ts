import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { MatDialog } from '@angular/material/dialog'
import { GridServiceMaterial, IColumn, MaterialGridComponent } from 'app/shared'
import { ISpNewsCategory } from './common/sp-news-category.model'
import { SpNewsCategoryService, SpNewsCategoryGridService } from './common/sp-news-category.service'
import { SpNewsCategoryFormComponent } from './sp-news-category-form/sp-news-category-form.component'

@Component({
  selector: 'app-sp-news-category',
  imports: [MaterialGridComponent],
  templateUrl: 'sp-news-category.component.html',
  styleUrl: './sp-news-category.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    SpNewsCategoryService,
    SpNewsCategoryGridService,
    {
      provide: GridServiceMaterial,
      useExisting: SpNewsCategoryGridService,
    },
  ],
})
export class SpNewsCategoryComponent {
  private $service = inject(SpNewsCategoryService)
  private $serviceGrid = inject(SpNewsCategoryGridService)
  private dialog = inject(MatDialog)

  readonly title = 'admin.spNewsCategory.title'
  readonly columns: IColumn[] = [
    {
      field: 'name_uz',
      header: 'admin.spNewsCategory.columns.nameUz',
      is_filter: true,
    },
    {
      field: 'name_kr',
      header: 'admin.spNewsCategory.columns.nameKr',
      is_filter: true,
    },
    {
      field: 'name_ru',
      header: 'admin.spNewsCategory.columns.nameRu',
      is_filter: true,
    },
  ]

  onClickAdd(event: any) {
    this.dialog
      .open(SpNewsCategoryFormComponent, {
        data: {},
      })
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          this.$serviceGrid.onLoadPage(this.$serviceGrid.pageEvent)
        }
      })
  }

  onRowSelect(event: ISpNewsCategory) {
    this.dialog
      .open(SpNewsCategoryFormComponent, {
        data: { newsCategory: event },
      })
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          this.$serviceGrid.onLoadPage(this.$serviceGrid.pageEvent)
        }
      })
  }
}
