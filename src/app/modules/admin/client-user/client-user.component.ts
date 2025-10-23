import { Component, inject } from '@angular/core'
import { ActivatedRoute, Router } from '@angular/router'
import { MaterialGridComponent, GridServiceMaterial, IColumn } from 'app/shared'
import { TranslocoService } from '@ngneat/transloco'
import { IClientUser } from './common/client-user.model'
import { ClientUserGridService } from './common/client-user.service'
import { ModerationType } from 'app/shared/enums/moderation-type.enum'
import { UserRole } from 'app/shared/enums/user-role.enum'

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
  private readonly serviceGrid = inject(ClientUserGridService)
  private readonly router = inject(Router)
  private readonly route = inject(ActivatedRoute)
  private readonly transloco = inject(TranslocoService)

  readonly title = 'admin.clientUser.title'

  readonly moderationOptions = Object.values(ModerationType).map((value) => ({
    value,
    label: this.transloco.translate(`admin.clientUser.moderation.${value}`),
  }))

  readonly roleOptions = Object.values(UserRole).map((value) => ({
    value,
    label: this.transloco.translate(`admin.clientUser.roles.${value}`),
  }))

  readonly columns: IColumn[] = [
    {
      field: 'fullname',
      header: 'admin.clientUser.columns.fullname',
      is_filter: true,
    },
    {
      field: 'phone',
      header: 'admin.clientUser.columns.phone',
      is_filter: true,
    },
    {
      field: 'email',
      header: 'admin.clientUser.columns.email',
      is_filter: true,
    },
    {
      field: 'role',
      header: 'admin.clientUser.columns.role',
      is_filter: true,
      filterType: 'select',
      filterOptions: this.roleOptions,
    },
    {
      field: 'moderation_type',
      header: 'admin.clientUser.columns.moderation',
      is_filter: true,
      filterType: 'select',
      filterOptions: this.moderationOptions,
    },
    {
      field: 'balance',
      header: 'admin.clientUser.columns.balance',
      is_filter: true,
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
