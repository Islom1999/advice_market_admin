import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { MatDialog } from '@angular/material/dialog'
import { GridServiceMaterial, IColumn, MaterialGridComponent } from 'app/shared'
import { SpAdviceServiceFormComponent } from './sp-advice-service-form/sp-advice-service-form.component'
import { ISpAdviceService } from './common/sp-advice-service.model'
import {
  SpAdviceServiceGridService,
  SpAdviceServiceService,
} from './common/sp-advice-service.service'

@Component({
  selector: 'app-sp-advice-service',
  standalone: true,
  imports: [MaterialGridComponent],
  templateUrl: './sp-advice-service.component.html',
  styleUrl: './sp-advice-service.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    SpAdviceServiceService,
    SpAdviceServiceGridService,
    {
      provide: GridServiceMaterial,
      useExisting: SpAdviceServiceGridService,
    },
  ],
})
export class SpAdviceServiceComponent {
  private $serviceGrid = inject(SpAdviceServiceGridService)
  private dialog = inject(MatDialog)

  readonly title = 'admin.spAdviceService.title'
  readonly columns: IColumn[] = [
    {
      field: 'name_uz',
      header: 'admin.spAdviceService.columns.nameUz',
      is_filter: true,
    },
    {
      field: 'name_ru',
      header: 'admin.spAdviceService.columns.nameRu',
      is_filter: true,
    },
    {
      field: 'name_kr',
      header: 'admin.spAdviceService.columns.nameKr',
      is_filter: true,
    },
    {
      field: 'description_uz',
      header: 'admin.spAdviceService.columns.descriptionUz',
      is_filter: true,
    },
  ]

  onClickAdd(event: any) {
    this.dialog
      .open(SpAdviceServiceFormComponent, {
        data: {},
      })
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          this.$serviceGrid.onLoadPage(this.$serviceGrid.pageEvent)
        }
      })
  }

  onRowSelect(event: ISpAdviceService) {
    this.dialog
      .open(SpAdviceServiceFormComponent, {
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
