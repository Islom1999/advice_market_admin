import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { MatDialog } from '@angular/material/dialog'
import { GridServiceMaterial, IColumn, MaterialGridComponent } from 'app/shared'
import { IClientPoster } from './common/client-poster.model'
import { ClientPosterGridService } from './common/client-poster.service'
import { ClientPosterDetailDialogComponent } from './client-poster-detail-dialog/client-poster-detail-dialog.component'
import { ClientPosterFormDialogComponent } from './client-poster-form-dialog/client-poster-form-dialog.component'
import { UserRole } from 'app/shared/enums/user-role.enum'

@Component({
  selector: 'app-client-poster',
  imports: [MaterialGridComponent],
  templateUrl: './client-poster.component.html',
  styleUrl: './client-poster.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: GridServiceMaterial,
      useExisting: ClientPosterGridService,
    },
  ],
})
export class ClientPosterComponent {
  private dialog = inject(MatDialog)
  private gridService = inject(ClientPosterGridService)

  readonly title = 'admin.clientPoster.title'
  readonly roleOptions = Object.values(UserRole).map((value) => ({
    value,
    label: `admin.clientUser.roles.${value}`,
  }))

  readonly columns: IColumn[] = [
    {
      field: 'fullname',
      header: 'admin.clientPoster.columns.fullname',
      is_filter: true,
    },
    {
      field: 'phone',
      header: 'admin.clientPoster.columns.phone',
      is_filter: true,
    },
    {
      field: 'title',
      header: 'admin.clientPoster.columns.title',
      is_filter: true,
    },
    {
      field: 'price',
      header: 'admin.clientPoster.columns.price',
      is_filter: true,
    },
    {
      field: 'preferred_date_from',
      header: 'admin.clientPoster.columns.preferredDateFrom',
      // is_filter: true,
    },
    {
      field: 'role',
      header: 'admin.clientPoster.columns.role',
      is_filter: true,
      filterType: 'select',
      filterOptions: this.roleOptions,
    },
  ]

  onClickAdd(): void {
    this.dialog
      .open(ClientPosterFormDialogComponent, {
        width: '640px',
        data: {},
      })
      .afterClosed()
      .subscribe((result) => {
        if (result?.saved) {
          this.reloadGrid()
        }
      })
  }

  onRowSelect(row: IClientPoster) {
    if (!row?.id) {
      return
    }

    this.dialog
      .open(ClientPosterDetailDialogComponent, {
        width: '520px',
        data: {
          id: row.id,
        },
      })
      .afterClosed()
      .subscribe((result) => {
        if (result?.updated || result?.deleted) {
          this.reloadGrid()
        }
      })
  }

  private reloadGrid(): void {
    this.gridService.onLoadPage({
      pageIndex: this.gridService.pageEvent.pageIndex,
      pageSize: this.gridService.pageEvent.pageSize,
      length: this.gridService.pageEvent.length,
    })
  }
}
