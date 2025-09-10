import { Injectable } from '@angular/core'
import { BaseCrudService, GridResponse, GridServiceMaterial } from 'app/shared'
import { Observable } from 'rxjs'
import { ISpAdviceService } from './sp-advice-service.model'

@Injectable({
  providedIn: 'root',
})
export class SpAdviceServiceService extends BaseCrudService<ISpAdviceService> {
  constructor() {
    super('admin/sp-advice-service')
  }
}

@Injectable({
  providedIn: 'root',
})
export class SpAdviceServiceGridService extends GridServiceMaterial<ISpAdviceService> {
  constructor(private $api: SpAdviceServiceService) {
    super()
  }

  getAllData(params: {
    page: number
    limit: number
    sort?: string
    order?: string
    filters?: string
  }): Observable<GridResponse<ISpAdviceService>> {
    return this.$api.getAllPagination(params)
  }
}
