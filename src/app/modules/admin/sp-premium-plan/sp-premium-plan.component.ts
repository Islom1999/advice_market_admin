import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { MatDialog } from '@angular/material/dialog'
import { MaterialGridComponent, GridServiceMaterial, IColumn } from 'app/shared'
import { ISpPremiumPlan } from './common/sp-premium-plan.model'
import { SpPremiumPlanService, SpPremiumPlanGridService } from './common/sp-premium-plan.service'
import { SpPremiumPlanFormComponent } from './sp-premium-plan-form/sp-premium-plan-form.component'

@Component({
  selector: 'app-sp-premium-plan',
  imports: [MaterialGridComponent],
  templateUrl: './sp-premium-plan.component.html',
  styleUrl: './sp-premium-plan.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    SpPremiumPlanService,
    SpPremiumPlanGridService,
    {
      provide: GridServiceMaterial,
      useExisting: SpPremiumPlanGridService,
    },
  ],
})
export class SpPremiumPlanComponent {
  private $service = inject(SpPremiumPlanService)
  private $serviceGrid = inject(SpPremiumPlanGridService)
  private dialog = inject(MatDialog)

  readonly title = 'admin.spPremiumPlan.title'
  readonly columns: IColumn[] = [
    {
      field: 'name_uz',
      header: 'admin.spPremiumPlan.columns.nameUz',
      is_filter: true,
    },
    {
      field: 'name_kr',
      header: 'admin.spPremiumPlan.columns.nameKr',
      is_filter: true,
    },
    {
      field: 'name_ru',
      header: 'admin.spPremiumPlan.columns.nameRu',
      is_filter: true,
    },
    {
      field: 'price',
      header: 'admin.spPremiumPlan.columns.price',
      is_filter: true,
    },
    {
      field: 'premium_date',
      header: 'admin.spPremiumPlan.columns.premiumDate',
      is_filter: true,
    },
    {
      field: 'ai_chat_limit',
      header: 'admin.spPremiumPlan.columns.ai_chat_limit',
      is_filter: true,
    },
    {
      field: 'user_role',
      header: 'admin.clientUser.labels.role',
      is_filter: true,
    },
  ]

  onClickAdd(event: any) {
    this.dialog
      .open(SpPremiumPlanFormComponent, {
        data: {},
      })
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          this.$serviceGrid.onLoadPage(this.$serviceGrid.pageEvent)
        }
      })
  }

  onRowSelect(event: ISpPremiumPlan) {
    this.dialog
      .open(SpPremiumPlanFormComponent, {
        data: { premiumPlan: event },
      })
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          this.$serviceGrid.onLoadPage(this.$serviceGrid.pageEvent)
        }
      })
  }
}
