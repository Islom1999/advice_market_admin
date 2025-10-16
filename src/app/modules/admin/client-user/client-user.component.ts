import { Component, inject } from '@angular/core'
import { ActivatedRoute, Router } from '@angular/router'
import { MaterialGridComponent, GridServiceMaterial, IColumn } from 'app/shared'
import { IClientUser } from './common/client-user.model'
import { ClientUserGridService } from './common/client-user.service'
import { ModerationType, ModerationTypeLabel } from 'app/shared/enums/moderation-type.enum'
import { UserRole, UserRoleLabel } from 'app/shared/enums/user-role.enum'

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

  moderationTypeLabels = ModerationTypeLabel
  moderationType: { label: string; value: ModerationType }[] = Object.entries(ModerationType).map(
    ([key, value]) => ({ label: this.moderationTypeLabels[key], value }),
  )

  readonly roleOptions = Object.values(UserRole).map((value) => ({
    value,
    label: UserRoleLabel[value],
  }))

  columns: IColumn[] = [
    {
      field: 'fullname',
      header: 'F.I.Sh',
      is_filter: true,
    },
    {
      field: 'phone',
      header: 'Telefon',
      is_filter: true,
    },
    {
      field: 'email',
      header: 'Email',
      is_filter: true,
    },
    {
      field: 'role',
      header: 'Rol',
      is_filter: true,
      filterType: 'select',
      filterOptions: this.roleOptions,
    },
    {
      field: 'moderation_type',
      header: 'Moderatsiya',
      is_filter: true,
      filterType: 'select',
      filterOptions: this.moderationType,
    },
    {
      field: 'balance',
      header: 'Balans',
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
