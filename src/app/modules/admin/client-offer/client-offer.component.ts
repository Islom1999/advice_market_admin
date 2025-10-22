import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { MatDialog } from '@angular/material/dialog'
import { MaterialGridComponent, GridServiceMaterial, IColumn } from 'app/shared'
import { IClientOffer, OfferStatus } from './common/client-offer.model'
import { ClientOfferGridService, ClientOfferService } from './common/client-offer.service'
import { ClientOfferDetailDialogComponent } from './client-offer-detail-dialog/client-offer-detail-dialog.component'

@Component({
  selector: 'app-client-offer',
  imports: [MaterialGridComponent],
  templateUrl: './client-offer.component.html',
  styleUrl: './client-offer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: GridServiceMaterial,
      useExisting: ClientOfferGridService,
    },
  ],
})
export class ClientOfferComponent {
  private $service = inject(ClientOfferService)
  private $serviceGrid = inject(ClientOfferGridService)
  private dialog = inject(MatDialog)

  readonly title = 'admin.clientOffer.title'
  readonly offerStatusOptions: { label: string; value: OfferStatus }[] = Object.entries(
    OfferStatus,
  ).map(([key, value]) => ({
    value,
    label: `admin.clientOffer.status.${key}`,
  }))
  readonly columns: IColumn[] = [
    {
      field: 'phone',
      header: 'admin.clientOffer.columns.phone',
      is_filter: true,
    },
    {
      field: 'title',
      header: 'admin.clientOffer.columns.title',
      is_filter: true,
    },
    {
      field: 'offer_status',
      header: 'admin.clientOffer.columns.status',
      is_filter: true,
      filterType: 'select',
      filterOptions: this.offerStatusOptions,
    },
    {
      field: 'description',
      header: 'admin.clientOffer.columns.description',
      is_filter: true,
    },
  ]
  onClickAdd(event: any) {
    // this.dialog
    //   .open(ClientOfferFormComponent, {
    //     data: {},
    //   })
    //   .afterClosed()
    //   .subscribe((res) => {
    //     if (res) {
    //       this.$serviceGrid.onLoadPage(this.$serviceGrid.pageEvent)
    //     }
    //   })
  }

  onRowSelect(event: IClientOffer) {
    if (!event?.id) {
      return
    }

    this.dialog
      .open(ClientOfferDetailDialogComponent, {
        width: '520px',
        data: { id: event.id },
      })
      .afterClosed()
      .subscribe((result) => {
        if (result?.updated) {
          this.$serviceGrid.onLoadPage(this.$serviceGrid.pageEvent)
        }
      })
  }
}
