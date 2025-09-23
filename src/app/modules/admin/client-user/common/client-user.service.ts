import { Injectable } from '@angular/core'
import { BaseCrudService, GridResponse, GridServiceMaterial } from 'app/shared'
import { Observable } from 'rxjs'
import { IClientUser } from './client-user.model'

@Injectable({
  providedIn: 'root',
})
export class ClientUserService extends BaseCrudService<IClientUser> {
  constructor() {
    super('admin/client-user')
  }
}

@Injectable({
  providedIn: 'root',
})
export class ClientUserGridService extends GridServiceMaterial<IClientUser> {
  constructor(private $api: ClientUserService) {
    super()
  }

  getAllData(params: {
    page: number
    limit: number
    sort?: string
    order?: string
    filters?: string
  }): Observable<GridResponse<IClientUser>> {
    return this.$api.getAllPagination(params)
  }
}
