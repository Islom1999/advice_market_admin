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

  columns: IColumn[] = [
    {
      field: 'name_uz',
      header: 'Name (Uz)',
    },
    {
      field: 'name_ru',
      header: 'Name (Ru)',
    },
    {
      field: 'name_kr',
      header: 'Name (Kr)',
    },
    {
      field: 'description_uz',
      header: 'Description (Uz)',
    },
    {
      field: 'description_ru',
      header: 'Description (Ru)',
    },
    {
      field: 'description_kr',
      header: 'Description (Kr)',
    },
    {
      field: 'file_image_id',
      header: 'Image ID',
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
