import { Component } from '@angular/core'
import { MaterialGridComponent, GridServiceMaterial, IColumn } from 'app/shared'
import { IServerEventHistory } from './common/server-event-history.model'
import {
  ServerEventHistoryGridService,
  ServerEventHistoryService,
} from './common/server-event-history.service'

@Component({
  selector: 'app-server-event-history',
  imports: [MaterialGridComponent],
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
  columns: IColumn[] = [
    {
      field: 'history_type_label',
      header: 'History Type',
    },
    {
      field: 'key',
      header: 'Key',
    },
    {
      field: 'value',
      header: 'Value',
    },
    {
      field: 'user_id',
      header: 'User ID',
    },
    {
      field: 'created_at',
      header: 'Created At',
    },
  ]

  onClickAdd(event: unknown) {}

  onRowSelect(event: IServerEventHistory) {}
}
