import { Injectable } from '@angular/core'
import { BaseCrudService, GridResponse, GridServiceMaterial } from 'app/shared'
import { Observable } from 'rxjs'
import { map } from 'rxjs/operators'
import { HistoryTypeLabel } from 'app/shared/enums/history-type.enum'
import { IServerEventHistory } from './server-event-history.model'

@Injectable({
  providedIn: 'root',
})
export class ServerEventHistoryService extends BaseCrudService<IServerEventHistory> {
  constructor() {
    super('admin/server-event-history')
  }
}

@Injectable({
  providedIn: 'root',
})
export class ServerEventHistoryGridService extends GridServiceMaterial<IServerEventHistory> {
  constructor(private $api: ServerEventHistoryService) {
    super()
  }

  getAllData(params: {
    page: number
    limit: number
    sort?: string
    order?: string
    filters?: string
  }): Observable<GridResponse<IServerEventHistory>> {
    return this.$api.getAllPagination(params).pipe(
      map((response) => ({
        ...response,
        data: response.data?.map((item) => ({
          ...item,
          value:
            item?.value && typeof item.value === 'object'
              ? JSON.stringify(item.value)
              : item.value,
          history_type_label:
            HistoryTypeLabel[item.history_type] ?? item.history_type,
        })),
      })),
    )
  }
}
