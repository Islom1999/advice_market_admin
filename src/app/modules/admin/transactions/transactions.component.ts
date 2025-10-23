import { Component, inject } from '@angular/core'
import { MaterialGridComponent, GridServiceMaterial, IColumn } from 'app/shared'
import { ITransaction } from './common/transactions.model'
import { TransactionsGridService, TransactionsService } from './common/transactions.service'
import { PaymentProvider } from 'app/shared/enums/payment-provider.enum'
import { TransactionStatus } from 'app/shared/enums/transaction-status.enum'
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

  readonly title = 'admin.transactions.title'
  readonly paymentProvider = Object.entries(PaymentProvider).map(([key, value]) => ({
    value,
    label: `admin.transactions.providers.${key}`,
  }))
  readonly transactionStatus = Object.entries(TransactionStatus).map(([key, value]) => ({
    value,
    label: `admin.transactions.status.${key}`,
  }))

  readonly columns: IColumn[] = [
    {
      field: 'trans_id',
      header: 'admin.transactions.columns.transId',
      is_filter: true,
    },
    {
      field: 'provider',
      header: 'admin.transactions.columns.provider',
      is_filter: true,
      filterType: 'select',
      filterOptions: this.paymentProvider,
    },
    {
      field: 'amount',
      header: 'admin.transactions.columns.amount',
      is_filter: true,
    },
    {
      field: 'status',
      header: 'admin.transactions.columns.status',
      filterType: 'select',
      filterOptions: this.transactionStatus,
      is_filter: true,
    },
    {
      field: 'user_id',
      header: 'admin.transactions.columns.userId',
      is_filter: true,
    },
    {
      field: 'order_id',
      header: 'admin.transactions.columns.orderId',
      is_filter: true,
    },
    {
      field: 'created_at',
      header: 'admin.transactions.columns.createdAt',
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
