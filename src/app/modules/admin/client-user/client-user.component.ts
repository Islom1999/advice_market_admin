import { Component, inject } from '@angular/core'
import { MatDialog } from '@angular/material/dialog'
import { MaterialGridComponent, GridServiceMaterial, IColumn } from 'app/shared'
import { IClientUser } from './common/client-user.model'
import { ClientUserService, ClientUserGridService } from './common/client-user.service'

@Component({
  selector: 'app-client-user',
  imports: [MaterialGridComponent],
  templateUrl: './client-user.component.html',
  styleUrl: './client-user.component.scss',
  providers: [
    {
      provide: GridServiceMaterial,
      useExisting: ClientUserGridService,
    },
  ],
})
export class ClientUserComponent {
  private $service = inject(ClientUserService)
  private $serviceGrid = inject(ClientUserGridService)
  private dialog = inject(MatDialog)

  columns: IColumn[] = [
    {
      field: 'fullname',
      header: 'fullname',
    },
    {
      field: 'phone',
      header: 'phone',
    },
    {
      field: 'email',
      header: 'email',
    },
    {
      field: 'role',
      header: 'role',
    },
  ]

  onClickAdd(event: any) {
    // this.dialog
    //   .open(ClientUserFormComponent, {
    //     data: {},
    //   })
    //   .afterClosed()
    //   .subscribe((res) => {
    //     if (res) {
    //       this.$serviceGrid.onLoadPage(this.$serviceGrid.pageEvent)
    //     }
    //   })
  }

  onRowSelect(event: IClientUser) {
    // this.dialog
    //   .open(ClientUserFormComponent, {
    //     data: { ClientUser: event },
    //   })
    //   .afterClosed()
    //   .subscribe((res) => {
    //     if (res) {
    //       this.$serviceGrid.onLoadPage(this.$serviceGrid.pageEvent)
    //     }
    //   })
  }
}
