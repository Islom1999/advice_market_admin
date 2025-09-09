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
  private $service = inject(SpLinksService)
  private $serviceGrid = inject(SpLinksGridService)
  private dialog = inject(MatDialog)

  columns: IColumn[] = [
    {
      field: 'name_uz',
      header: 'Name (Uz)',
    },
    {
      field: 'name_kr',
      header: 'Name (Kr)',
    },
    {
      field: 'name_ru',
      header: 'Name (Ru)',
    },
    {
      field: 'link',
      header: 'Link',
    },
    {
      field: 'file_image_id',
      header: 'Image ID',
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
