import { Component, inject } from '@angular/core'
import { MatDialog } from '@angular/material/dialog'
import { MaterialGridComponent, GridServiceMaterial, IColumn } from 'app/shared'
import { IClientOffer } from './common/client-offer.model'
import { ClientOfferGridService, ClientOfferService } from './common/client-offer.service'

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

  columns: IColumn[] = [
    {
      field: 'phone',
      header: 'phone',
    },
    {
      field: 'title',
      header: 'title',
    },
    {
      field: 'offer_status',
      header: 'offer_status',
    },
    {
      field: 'description',
      header: 'description',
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
    // this.dialog
    //   .open(ClientOfferFormComponent, {
    //     data: { ClientOffer: event },
    //   })
    //   .afterClosed()
    //   .subscribe((res) => {
    //     if (res) {
    //       this.$serviceGrid.onLoadPage(this.$serviceGrid.pageEvent)
    //     }
    //   })
  }
}
