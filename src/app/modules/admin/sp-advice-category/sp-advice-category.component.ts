import { ChangeDetectionStrategy, Component, inject } from "@angular/core"
import { MatDialog } from "@angular/material/dialog"
import { GridServiceMaterial, IColumn, MaterialGridComponent } from "app/shared"
import { SpAdviceCategoryFormComponent } from "./sp-advice-category-form/sp-advice-category.component"
import { ISpAdviceCategory } from "./common/sp-advice-category.model"
import {
  SpAdviceCategoryGridService,
  SpAdviceCategoryService,
} from "./common/sp-advice-category.service"

@Component({
  selector: "app-sp-advice-category",
  standalone: true,
  imports: [MaterialGridComponent],
  templateUrl: "./sp-advice-category.component.html",
  styleUrl: "./sp-advice-category.component.css",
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

  readonly title = "admin.spAdviceCategory.title"
  readonly columns: IColumn[] = [
    {
      field: "name_uz",
      header: "admin.spAdviceCategory.columns.nameUz",
      is_filter: true,
    },
    {
      field: "name_kr",
      header: "admin.spAdviceCategory.columns.nameKr",
      is_filter: true,
    },
    {
      field: "name_ru",
      header: "admin.spAdviceCategory.columns.nameRu",
      is_filter: true,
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
