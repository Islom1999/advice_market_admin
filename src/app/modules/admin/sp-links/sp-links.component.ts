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
  private readonly gridService = inject(SpLinksGridService)
  private dialog = inject(MatDialog)

  readonly title = 'admin.spLinks.title'
  readonly columns: IColumn[] = [
    {
      field: 'name_uz',
      header: 'admin.spLinks.columns.nameUz',
      is_filter: true,
    },
    {
      field: 'name_kr',
      header: 'admin.spLinks.columns.nameKr',
      is_filter: true,
    },
    {
      field: 'name_ru',
      header: 'admin.spLinks.columns.nameRu',
      is_filter: true,
    },
    {
      field: 'link',
      header: 'admin.spLinks.columns.link',
      is_filter: true,
    },
    {
      field: 'file_image_id',
      header: 'admin.spLinks.columns.imageId',
      is_filter: true,
    },
  ]

  onClickAdd(event?: any) {
    this.dialog
      .open(SpLinksFormComponent, {
        data: {},
      })
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          this.gridService.onLoadPage(this.gridService.pageEvent)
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
          this.gridService.onLoadPage(this.gridService.pageEvent)
        }
      })
  }
}
