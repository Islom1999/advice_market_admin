import { Injectable } from '@angular/core'
import { BaseCrudService, GridResponse, GridServiceMaterial } from 'app/shared'
import { Observable } from 'rxjs'
import { IClientOffer } from './client-offer.model'

@Injectable({
  providedIn: 'root',
})
export class ClientOfferService extends BaseCrudService<IClientOffer> {
  constructor() {
    super('admin/client-offer')
  }
}

@Injectable({
  providedIn: 'root',
})
export class ClientOfferGridService extends GridServiceMaterial<IClientOffer> {
  constructor(private $api: ClientOfferService) {
    super()
  }

  getAllData(params: {
    page: number
    limit: number
    sort?: string
    order?: string
    filters?: string
  }): Observable<GridResponse<IClientOffer>> {
    return this.$api.getAllPagination(params)
  }
}
