import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Inject,
  inject,
  signal,
} from '@angular/core'
import { CommonModule } from '@angular/common'
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog'
import { MatButtonModule } from '@angular/material/button'
import { MatIconModule } from '@angular/material/icon'
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner'
import { MatListModule } from '@angular/material/list'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { TransactionsService } from '../common/transactions.service'
import { ITransaction } from '../common/transactions.model'
import { PaymentProvider } from 'app/shared/enums/payment-provider.enum'
import { TransactionStatus } from 'app/shared/enums/transaction-status.enum'
import { TranslocoPipe } from '@ngneat/transloco'

@Component({
  selector: 'app-transactions-detail-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatListModule,
    TranslocoPipe,
  ],
  templateUrl: './transactions-detail-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TransactionsDetailDialogComponent {
  private dialogRef = inject(MatDialogRef<TransactionsDetailDialogComponent>)
  private transactionsService = inject(TransactionsService)
  private destroyRef = inject(DestroyRef)

  readonly isLoading = signal<boolean>(true)
  readonly transaction = signal<ITransaction | null>(null)

  constructor(
    @Inject(MAT_DIALOG_DATA)
    private data: { id: string },
  ) {
    this.loadTransaction()
  }

  private loadTransaction() {
    this.isLoading.set(true)
    this.transactionsService
      .getById(this.data.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (transaction) => {
          const providerKey =
            transaction?.provider && transaction.provider in PaymentProvider
              ? `admin.transactions.providers.${transaction.provider}`
              : transaction.provider

          const statusKey =
            transaction?.status && transaction.status in TransactionStatus
              ? `admin.transactions.status.${transaction.status}`
              : transaction.status

          this.transaction.set({
            ...transaction,
            provider_label: providerKey,
            status_label: statusKey,
          })
          this.isLoading.set(false)
        },
        error: (error) => {
          console.error(error)
          this.isLoading.set(false)
          this.dialogRef.close(false)
        },
      })
  }

  close() {
    this.dialogRef.close(false)
  }
}
