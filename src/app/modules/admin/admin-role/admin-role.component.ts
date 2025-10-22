import { Component, inject } from '@angular/core'
import { MatDialog } from '@angular/material/dialog'
import { GridServiceMaterial, IColumn, MaterialGridComponent } from 'app/shared'
import { AdminRoleFormComponent } from './admin-role-form/admin-role-form.component'
import { IAdminRole } from './common/admin-role.model'
import { AdminRoleService, AdminRoleGridService } from './common/admin-role.service'

@Component({
  selector: 'app-admin-role',
  imports: [MaterialGridComponent],
  templateUrl: './admin-role.component.html',
  styleUrl: './admin-role.component.css',
  providers: [
    {
      provide: GridServiceMaterial,
      useExisting: AdminRoleGridService,
    },
  ],
})
export class AdminRoleComponent {
  private $service = inject(AdminRoleService)
  private $serviceGrid = inject(AdminRoleGridService)
  private dialog = inject(MatDialog)

  readonly title = 'admin.role.title'
  readonly addButtonLabel = 'admin.role.actions.add'
  readonly columns: IColumn[] = [
    {
      field: 'name',
      header: 'admin.role.columns.name',
      is_filter: true,
    },
    {
      field: 'description',
      header: 'admin.role.columns.description',
      is_filter: true,
    },
  ]

  onClickAdd(event: any) {
    this.dialog
      .open(AdminRoleFormComponent, {
        data: {},
      })
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          this.$serviceGrid.onLoadPage(this.$serviceGrid.pageEvent)
        }
      })
  }

  onRowSelect(event: IAdminRole) {
    this.dialog
      .open(AdminRoleFormComponent, {
        data: { adminRole: event },
      })
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          this.$serviceGrid.onLoadPage(this.$serviceGrid.pageEvent)
        }
      })
  }
}
