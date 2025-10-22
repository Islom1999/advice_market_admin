import { Component, inject } from '@angular/core'
import { MaterialGridComponent, GridServiceMaterial, IColumn } from 'app/shared'
import { ITransaction } from './common/transactions.model'
import { TransactionsGridService, TransactionsService } from './common/transactions.service'
import { PaymentProvider, PaymentProviderLabel } from 'app/shared/enums/payment-provider.enum'
import { TransactionStatus, TransactionStatusLabel } from 'app/shared/enums/transaction-status.enum'
import { MatDialog } from '@angular/material/dialog'
import { TransactionsDetailDialogComponent } from './transactions-detail-dialog/transactions-detail-dialog.component'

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
  standalone: true,
})
export class TransactionsComponent {
  private dialog = inject(MatDialog)

  paymentProvider: { value: string; label: string }[] = Object.entries(PaymentProvider).map(
    ([key, value]) => ({ value: value, label: PaymentProviderLabel[key] }),
  )
  transactionStatus: { value: string; label: string }[] = Object.entries(TransactionStatus).map(
    ([key, value]) => ({ value: value, label: TransactionStatusLabel[key] }),
  )

  columns: IColumn[] = [
    {
      field: 'trans_id',
      header: 'Transaction ID',
      is_filter: true,
    },
    {
      field: 'provider',
      header: 'Provider',
      is_filter: true,
      filterType: 'select',
      filterOptions: this.paymentProvider,
    },
    {
      field: 'amount',
      header: 'Amount',
      is_filter: true,
    },
    {
      field: 'status',
      header: 'Status',
      filterType: 'select',
      filterOptions: this.transactionStatus,
      is_filter: true,
    },
    {
      field: 'user_id',
      header: 'User ID',
      is_filter: true,
    },
    {
      field: 'order_id',
      header: 'Order ID',
      is_filter: true,
    },
    {
      field: 'created_at',
      header: 'Created At',
    },
  ]

  onClickAdd(event: unknown) {}

  onRowSelect(event: ITransaction) {
    if (!event?.id) {
      return
    }

    this.dialog.open(TransactionsDetailDialogComponent, {
      width: '520px',
      data: { id: event.id },
    })
  }
}
