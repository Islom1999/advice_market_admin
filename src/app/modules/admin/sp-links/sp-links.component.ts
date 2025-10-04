import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { GridServiceMaterial, IColumn, MaterialGridComponent } from 'app/shared'
import { SpLinksGridService, SpLinksService } from './common/sp-links.service'
import { ISpLinks } from './common/sp-links.model'
import { MatDialog } from '@angular/material/dialog'
import { SpLinksFormComponent } from './sp-links-form/sp-links-form.component'

@Component({
  selector: 'app-sp-links',
  standalone: true,
  imports: [MaterialGridComponent],
  templateUrl: './sp-links.component.html',
  styleUrl: './sp-links.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    SpLinksService,
    SpLinksGridService,
    {
      provide: GridServiceMaterial,
      useExisting: SpLinksGridService,
    },
  ],
})
export class SpLinksComponent {
  private $serviceGrid = inject(SpLinksGridService)
  private dialog = inject(MatDialog)

  columns: IColumn[] = [
    {
      field: 'name_uz',
      header: 'Name (Uz)',
      is_filter: true,
    },
    {
      field: 'name_kr',
      header: 'Name (Kr)',
      is_filter: true,
    },
    {
      field: 'name_ru',
      header: 'Name (Ru)',
      is_filter: true,
    },
    {
      field: 'link',
      header: 'Link',
      is_filter: true,
    },
    {
      field: 'file_image_id',
      header: 'Image ID',
      is_filter: true,
    },
  ]

  onClickAdd(event: any) {
    this.dialog
      .open(SpLinksFormComponent, {
        data: {},
      })
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          this.$serviceGrid.onLoadPage(this.$serviceGrid.pageEvent)
        }
      })
  }

  onRowSelect(event: ISpLinks) {
    this.dialog
      .open(SpLinksFormComponent, {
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
