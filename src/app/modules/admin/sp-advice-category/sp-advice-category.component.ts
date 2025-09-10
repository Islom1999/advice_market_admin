import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { MatDialog } from '@angular/material/dialog'
import { GridServiceMaterial, IColumn, MaterialGridComponent } from 'app/shared'
import { SpAdviceCategoryFormComponent } from './sp-advice-category-form/sp-advice-category.component'
import { ISpAdviceCategory } from './common/sp-advice-category.model'
import { SpAdviceCategoryGridService, SpAdviceCategoryService } from './common/sp-advice-category.service'

@Component({
  selector: 'app-sp-advice-category',
  standalone: true,
  imports: [MaterialGridComponent],
  templateUrl: './sp-advice-category.component.html',
  styleUrl: './sp-advice-category.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    SpAdviceCategoryService,
    SpAdviceCategoryGridService,
    {
      provide: GridServiceMaterial,
      useExisting: SpAdviceCategoryGridService,
    },
  ],
})
export class SpAdviceCategoryComponent {
  private $serviceGrid = inject(SpAdviceCategoryGridService)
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
      .open(SpAdviceCategoryFormComponent, {
        data: {},
      })
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          this.$serviceGrid.onLoadPage(this.$serviceGrid.pageEvent)
        }
      })
  }

  onRowSelect(event: ISpAdviceCategory) {
    this.dialog
      .open(SpAdviceCategoryFormComponent, {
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
