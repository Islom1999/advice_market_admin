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
import { PaymentProviderLabel } from 'app/shared/enums/payment-provider.enum'
import { TransactionStatusLabel } from 'app/shared/enums/transaction-status.enum'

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
          this.transaction.set({
            ...transaction,
            provider_label: PaymentProviderLabel[transaction.provider] ?? transaction.provider,
            status_label: TransactionStatusLabel[transaction.status] ?? transaction.status,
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
