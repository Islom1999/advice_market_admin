import { CommonModule } from '@angular/common'
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Inject,
  inject,
  signal,
} from '@angular/core'
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog'
import { MatButtonModule } from '@angular/material/button'
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { TranslocoPipe, TranslocoService } from '@ngneat/transloco'
import { ClientPosterService } from '../common/client-poster.service'
import { IClientPoster } from '../common/client-poster.model'
import { ClientPosterFormDialogComponent } from '../client-poster-form-dialog/client-poster-form-dialog.component'

@Component({
  selector: 'app-client-poster-detail-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    TranslocoPipe,
  ],
  templateUrl: './client-poster-detail-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientPosterDetailDialogComponent {
  private dialogRef = inject(MatDialogRef<ClientPosterDetailDialogComponent>)
  private destroyRef = inject(DestroyRef)
  private clientPosterService = inject(ClientPosterService)
  private dialog = inject(MatDialog)
  private transloco = inject(TranslocoService)

  readonly isLoading = signal<boolean>(true)
  readonly isDeleting = signal<boolean>(false)
  readonly poster = signal<IClientPoster | null>(null)
  readonly error = signal<string | null>(null)

  constructor(
    @Inject(MAT_DIALOG_DATA)
    private data: { id: string },
  ) {
    this.loadPoster()
  }

  private loadPoster(): void {
    this.isLoading.set(true)
    this.error.set(null)
    this.clientPosterService
      .getById(this.data.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (poster) => {
          this.poster.set(poster)
          this.isLoading.set(false)
        },
        error: (error) => {
          console.error(error)
          this.isLoading.set(false)
          this.dialogRef.close(false)
        },
      })
  }

  editPoster(): void {
    const current = this.poster()
    if (!current || this.isLoading()) {
      return
    }

    this.dialog
      .open(ClientPosterFormDialogComponent, {
        width: '640px',
        data: {
          poster: current,
        },
      })
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result) => {
        if (result?.saved && result.poster) {
          this.dialogRef.close({
            updated: true,
            poster: result.poster,
          })
        }
      })
  }

  deletePoster(): void {
    const current = this.poster()
    if (!current || this.isDeleting()) {
      return
    }

    const confirmMessage = this.transloco.translate('admin.clientPoster.detail.confirmDelete')
    if (!window.confirm(confirmMessage)) {
      return
    }

    this.isDeleting.set(true)
    this.error.set(null)

    this.clientPosterService
      .delete(current.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.isDeleting.set(false)
          this.dialogRef.close({ deleted: true })
        },
        error: (err) => {
          console.error(err)
          this.isDeleting.set(false)
          this.error.set(this.resolveErrorMessage(err))
        },
      })
  }

  close(): void {
    if (!this.isDeleting()) {
      this.dialogRef.close(false)
    }
  }

  private resolveErrorMessage(error: any): string {
    const backendMessage = error?.error?.message
    const message = Array.isArray(backendMessage)
      ? backendMessage.join(', ')
      : backendMessage ?? 'admin.common.errors.unknown'
    if (typeof message === 'string' && message.startsWith('admin.')) {
      return this.transloco.translate(message)
    }
    return message
  }
}
