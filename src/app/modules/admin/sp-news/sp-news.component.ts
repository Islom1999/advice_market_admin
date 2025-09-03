import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { SpNewsGridService, SpNewsService } from './common/sp-news.service'
import { GridServiceMaterial, IColumn, MaterialGridComponent } from 'app/shared'
import { MatDialog } from '@angular/material/dialog'
import { ISpNews } from './common/sp-news.model'
import { SpNewsFormComponent } from './sp-news-form/sp-news-form.component'

@Component({
  selector: 'app-sp-news',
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
  private $service = inject(SpNewsService)
  private $serviceGrid = inject(SpNewsGridService)
  private dialog = inject(MatDialog)

  columns: IColumn[] = [
    // {
    //   field: 'image',
    //   header: 'image',
    // },
    {
      field: 'title',
      header: 'title',
    },
    {
      field: 'description',
      header: 'description',
    },
    {
      field: 'sp_news_category_id',
      header: 'sp_news_category_id',
    },
    {
      field: 'admin_id',
      header: 'admin_id',
    },
  ]

  onClickAdd(event: any) {
    this.dialog
      .open(SpNewsFormComponent, {
        data: {},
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
