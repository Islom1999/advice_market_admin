import { Component, inject } from '@angular/core'
import { MaterialGridComponent, GridServiceMaterial, IColumn } from 'app/shared'
import { IServerEventHistory } from './common/server-event-history.model'
import {
  ServerEventHistoryGridService,
  ServerEventHistoryService,
} from './common/server-event-history.service'
import { HistoryType, HistoryTypeLabel } from 'app/shared/enums/history-type.enum'
import { TranslocoPipe } from '@ngneat/transloco'
import { JsonToObjPipe } from './common/json-to-obj.pipe'
import { MatDialog } from '@angular/material/dialog'
import { ServerEventHistoryDetailDialogComponent } from './server-event-history-detail-dialog/server-event-history-detail-dialog.component'

@Component({
  selector: 'app-server-event-history',
  imports: [MaterialGridComponent, TranslocoPipe, JsonToObjPipe],
  templateUrl: './server-event-history.component.html',
  styleUrl: './server-event-history.component.scss',
  providers: [
    ServerEventHistoryService,
    ServerEventHistoryGridService,
    {
      provide: GridServiceMaterial,
      useExisting: ServerEventHistoryGridService,
    },
  ],
})
export class ServerEventHistoryComponent {
  private dialog = inject(MatDialog)

  HistoryTypeLabels = HistoryTypeLabel
  historyType: { label: string; value: HistoryType }[] = Object.entries(HistoryType).map(
    ([key, value]) => ({ label: this.HistoryTypeLabels[key], value }),
  )

  value = { price: 100000, user_id: '55ac68ca-2244-4083-b423-299ed440f258', fullname: '' }

  columns: IColumn[] = [
    {
      field: 'history_type_label',
      header: 'History Type',
      // is_filter: true,
      // filterType: 'select',
      // filterOptions: this.historyType,
    },
    {
      field: 'key',
      header: 'Key',
    },
    {
      field: 'value',
      header: 'Value',
      template: 'custom',
    },
    {
      field: 'user_id',
      header: 'User ID',
      is_filter: true,
    },
    {
      field: 'created_at',
      header: 'Created At',
    },
  ]

  onClickAdd(event: unknown) {}

  onRowSelect(event: IServerEventHistory) {
    if (!event?.id) {
      return
    }

    this.dialog.open(ServerEventHistoryDetailDialogComponent, {
      width: '520px',
      data: { id: event.id },
    })
  }
}
