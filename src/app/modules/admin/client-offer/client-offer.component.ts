import { Component, inject } from '@angular/core'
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

  offerStatus: { label: string; value: OfferStatus }[] = Object.entries(OfferStatus).map(
    ([key, value]) => ({ label: key, value }),
  )

  columns: IColumn[] = [
    {
      field: 'phone',
      header: 'phone',
      is_filter: true,
    },
    {
      field: 'title',
      header: 'title',
      is_filter: true,
    },
    {
      field: 'offer_status',
      header: 'offer_status',
      is_filter: true,
      filterType: 'select',
      filterOptions: this.offerStatus,
    },
    {
      field: 'description',
      header: 'description',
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
