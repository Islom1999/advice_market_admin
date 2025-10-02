import { Component } from '@angular/core'
import { MaterialGridComponent, GridServiceMaterial, IColumn } from 'app/shared'
import { ITransaction } from './common/transactions.model'
import {
  TransactionsGridService,
  TransactionsService,
} from './common/transactions.service'

@Component({
  selector: 'app-transactions',
  imports: [MaterialGridComponent],
  templateUrl: './transactions.component.html',
  styleUrl: './transactions.component.scss',
  providers: [
    TransactionsService,
    TransactionsGridService,
    {
      provide: GridServiceMaterial,
      useExisting: TransactionsGridService,
    },
  ],
})
export class TransactionsComponent {
  columns: IColumn[] = [
    {
      field: 'trans_id',
      header: 'Transaction ID',
    },
    {
      field: 'provider_label',
      header: 'Provider',
    },
    {
      field: 'amount',
      header: 'Amount',
    },
    {
      field: 'status_label',
      header: 'Status',
    },
    {
      field: 'user_id',
      header: 'User ID',
    },
    {
      field: 'order_id',
      header: 'Order ID',
    },
    {
      field: 'created_at',
      header: 'Created At',
    },
  ]

  onClickAdd(event: unknown) {}

  onRowSelect(event: ITransaction) {}
}
