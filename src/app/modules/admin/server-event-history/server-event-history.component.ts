import { Component, inject } from '@angular/core'
import { MaterialGridComponent, GridServiceMaterial, IColumn } from 'app/shared'
import { IServerEventHistory } from './common/server-event-history.model'
import {
  ServerEventHistoryGridService,
  ServerEventHistoryService,
} from './common/server-event-history.service'
import { MatDialog } from '@angular/material/dialog'
import { ServerEventHistoryDetailDialogComponent } from './server-event-history-detail-dialog/server-event-history-detail-dialog.component'
import { JsonToObjPipe } from './common/json-to-obj.pipe'
import { TranslocoPipe } from '@ngneat/transloco'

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

  readonly title = 'admin.serverEventHistory.title'
  readonly columns: IColumn[] = [
    {
      field: 'history_type_label',
      header: 'admin.serverEventHistory.columns.type',
    },
    {
      field: 'key',
      header: 'admin.serverEventHistory.columns.key',
    },
    {
      field: 'value',
      header: 'admin.serverEventHistory.columns.value',
      template: 'custom',
    },
    {
      field: 'user_id',
      header: 'admin.serverEventHistory.columns.user',
      is_filter: true,
    },
    {
      field: 'created_at',
      header: 'admin.serverEventHistory.columns.createdAt',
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
