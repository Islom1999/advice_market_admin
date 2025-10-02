import { Injectable } from '@angular/core'
import { BaseCrudService, GridResponse, GridServiceMaterial } from 'app/shared'
import { Observable } from 'rxjs'
import { IPagination } from 'app/core/services/bace.model'
import {
  IAddBalanceRequest,
  IClientOrder,
  IClientUser,
  IClientUserUpdateDto,
} from './client-user.model'

@Injectable({
  providedIn: 'root',
})
export class ClientUserService extends BaseCrudService<IClientUser> {
  constructor() {
    super('admin/client-user')
  }

  updateClientUser(id: string, dto: IClientUserUpdateDto) {
    return this.update(id, dto)
  }

  addBalance(dto: IAddBalanceRequest) {
    return this.baseApi.post<{ message: string; new_balance: number }>(
      `${this.endpoint}/balance/add`,
      dto,
    )
  }

  getClientOrders(clientUserId: string, page = 1, limit = 10) {
    return this.baseApi.get<IPagination<IClientOrder>>(
      'admin/client-order/pagination',
      {
        queryParams: {
          page,
          limit,
          client_user_id: clientUserId,
        },
      },
    )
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
