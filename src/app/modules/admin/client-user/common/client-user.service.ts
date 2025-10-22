import { Injectable } from '@angular/core'
import { BaseCrudService, GridResponse, GridServiceMaterial } from 'app/shared'
import { Observable } from 'rxjs'
import { IPagination } from 'app/core/services/bace.model'
import {
  IAddBalanceRequest,
  IClientAdviceFile,
  IClientAdviceFileCreate,
  IClientAdviceFileUpdate,
  IClientAdviceService,
  IClientAdviceServiceCreate,
  IClientAdviceServiceUpdate,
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

  createClientAdviceService(dto: IClientAdviceServiceCreate) {
    return this.baseApi.post<IClientAdviceService>('admin/client-advice-service', dto)
  }

  updateClientAdviceService(id: string, dto: IClientAdviceServiceUpdate) {
    return this.baseApi.put<IClientAdviceService>(`admin/client-advice-service/${id}`, dto)
  }

  deleteClientAdviceService(id: string) {
    return this.baseApi.delete<void>(`admin/client-advice-service/${id}`)
  }

  createClientAdviceFile(dto: IClientAdviceFileCreate) {
    return this.baseApi.post<IClientAdviceFile>('admin/client-advice-file', dto)
  }

  updateClientAdviceFile(id: string, dto: IClientAdviceFileUpdate) {
    return this.baseApi.put<IClientAdviceFile>(`admin/client-advice-file/${id}`, dto)
  }

  deleteClientAdviceFile(id: string) {
    return this.baseApi.delete<void>(`admin/client-advice-file/${id}`)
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
