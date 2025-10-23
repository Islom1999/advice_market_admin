import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { SpNewsGridService, SpNewsService } from './common/sp-news.service'
import { GridServiceMaterial, IColumn, MaterialGridComponent } from 'app/shared'
import { MatDialog } from '@angular/material/dialog'
import { ISpNews } from './common/sp-news.model'
import { SpNewsFormComponent } from './sp-news-form/sp-news-form.component'

@Component({
  selector: 'app-sp-news',
  standalone: true,
  imports: [MaterialGridComponent],
  templateUrl: './sp-news.component.html',
  styleUrl: './sp-news.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    SpNewsService,
    SpNewsGridService,
    {
      provide: GridServiceMaterial,
      useExisting: SpNewsGridService,
    },
  ],
})
export class SpNewsComponent {
  private $serviceGrid = inject(SpNewsGridService)
  private dialog = inject(MatDialog)

  readonly title = 'admin.spNews.title'
  readonly columns: IColumn[] = [
    {
      field: 'title',
      header: 'admin.spNews.columns.title',
      is_filter: true,
    },
    // {
    //   field: 'description',
    //   header: 'Description',
    // },
    // {
    //   field: 'sp_news_category_id',
    //   header: 'Category ID',
    // },
    // {
    //   field: 'admin_id',
    //   header: 'Admin ID',
    // },
  ]

  onClickAdd(event: any) {
    this.dialog
      .open(SpNewsFormComponent, {
        data: {}, // Yangi yozuv uchun bo'sh data
      })
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          this.$serviceGrid.onLoadPage(this.$serviceGrid.pageEvent)
        }
      })
  }

  onRowSelect(event: ISpNews) {
    this.dialog
      .open(SpNewsFormComponent, {
        data: { Links: event },
      })
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          this.$serviceGrid.onLoadPage(this.$serviceGrid.pageEvent)
        }
      })
  }
}
