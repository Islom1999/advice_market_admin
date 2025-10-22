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
import { JsonPipe } from '@angular/common'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { ServerEventHistoryService } from '../common/server-event-history.service'
import { IServerEventHistory } from '../common/server-event-history.model'
import { HistoryTypeLabel } from 'app/shared/enums/history-type.enum'
import { JsonToObjPipe } from '../common/json-to-obj.pipe'
import { TranslocoPipe } from '@ngneat/transloco'

@Component({
  selector: 'app-server-event-history-detail-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatListModule,
    JsonPipe,
    JsonToObjPipe,
    TranslocoPipe,
  ],
  templateUrl: './server-event-history-detail-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServerEventHistoryDetailDialogComponent {
  private dialogRef = inject(MatDialogRef<ServerEventHistoryDetailDialogComponent>)
  private destroyRef = inject(DestroyRef)
  private serverEventHistoryService = inject(ServerEventHistoryService)

  readonly isLoading = signal<boolean>(true)
  readonly history = signal<IServerEventHistory | null>(null)

  readonly historyTypeLabel = HistoryTypeLabel

  constructor(
    @Inject(MAT_DIALOG_DATA)
    private data: { id: string },
  ) {
    this.loadHistory()
  }

  private loadHistory() {
    this.isLoading.set(true)
    this.serverEventHistoryService
      .getById(this.data.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (history) => {
          this.history.set({
            ...history,
            history_type_label: HistoryTypeLabel[history.history_type] ?? history.history_type,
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

  getParsedValue(): unknown {
    const value = this.history()?.value
    if (!value) {
      return null
    }
    if (typeof value === 'string') {
      try {
        return JSON.parse(value)
      } catch (error) {
        return value
      }
    }
    return value
  }

  close() {
    this.dialogRef.close(false)
  }
}
