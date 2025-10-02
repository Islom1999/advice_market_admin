import { Component, inject } from '@angular/core'
import { ActivatedRoute, Router } from '@angular/router'
import { MaterialGridComponent, GridServiceMaterial, IColumn } from 'app/shared'
import { IClientUser } from './common/client-user.model'
import { ClientUserGridService } from './common/client-user.service'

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
  private $serviceGrid = inject(ClientUserGridService)
  private router = inject(Router)
  private route = inject(ActivatedRoute)

  columns: IColumn[] = [
    {
      field: 'fullname',
      header: 'F.I.Sh',
    },
    {
      field: 'phone',
      header: 'Telefon',
    },
    {
      field: 'email',
      header: 'Email',
    },
    {
      field: 'role',
      header: 'Rol',
    },
    {
      field: 'moderation_type',
      header: 'Moderatsiya',
    },
    {
      field: 'balance',
      header: 'Balans',
    },
  ]

  onClickAdd(event: unknown) {
    // Add flow is not required in this view yet
  }

  onRowSelect(event: IClientUser) {
    if (event?.id) {
      this.router.navigate([event.id], { relativeTo: this.route })
    }
  }
}
