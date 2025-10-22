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
import { MatSelectModule } from '@angular/material/select'
import { MatFormFieldModule } from '@angular/material/form-field'
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms'
import { MatInputModule } from '@angular/material/input'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { ClientOfferService } from '../common/client-offer.service'
import { IClientOffer, OfferStatus } from '../common/client-offer.model'
import { TranslocoPipe } from '@ngneat/transloco'

@Component({
  selector: 'app-client-offer-detail-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatInputModule,
    TranslocoPipe,
  ],
  templateUrl: './client-offer-detail-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientOfferDetailDialogComponent {
  private dialogRef = inject(MatDialogRef<ClientOfferDetailDialogComponent>)
  private destroyRef = inject(DestroyRef)
  private fb = inject(FormBuilder)
  private clientOfferService = inject(ClientOfferService)

  readonly isLoading = signal<boolean>(true)
  readonly isSaving = signal<boolean>(false)
  readonly offer = signal<IClientOffer | null>(null)
  readonly statusOptions = Object.values(OfferStatus)

  readonly statusForm = this.fb.group({
    offer_status: [null as OfferStatus | null, Validators.required],
  })

  constructor(
    @Inject(MAT_DIALOG_DATA)
    private data: { id: string },
  ) {
    this.loadOffer()
  }

  private loadOffer() {
    this.isLoading.set(true)
    this.clientOfferService
      .getById(this.data.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (offer) => {
          this.offer.set(offer)
          this.statusForm.patchValue({ offer_status: offer.offer_status ?? null })
          this.isLoading.set(false)
        },
        error: (error) => {
          console.error(error)
          this.isLoading.set(false)
          this.dialogRef.close(false)
        },
      })
  }

  save() {
    if (this.statusForm.invalid || !this.offer()) {
      this.statusForm.markAllAsTouched()
      return
    }

    const current = this.offer()!
    const updatedStatus = this.statusForm.value.offer_status ?? current.offer_status

    this.isSaving.set(true)
    this.clientOfferService
      .update(current.id, {
        title: current.title,
        description: current.description,
        phone: current.phone,
        offer_status: updatedStatus,
        client_user_id: current.client_user_id,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (result) => {
          this.isSaving.set(false)
          this.dialogRef.close({ updated: true, offer: result })
        },
        error: (error) => {
          console.error(error)
          this.isSaving.set(false)
        },
      })
  }

  close() {
    if (!this.isSaving()) {
      this.dialogRef.close(false)
    }
  }
}
