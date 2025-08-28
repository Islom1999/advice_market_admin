import { Injectable } from '@angular/core'
import { BaseCrudService, GridResponse, GridServiceMaterial } from 'app/shared'
import { ISpNews } from './sp-news.model'
import { Observable } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class SpNewsService extends BaseCrudService<ISpNews> {
  constructor() {
    super('admin/sp-news')
  }
}

@Injectable({
  providedIn: 'root',
})
export class SpNewsGridService extends GridServiceMaterial<ISpNews> {
  constructor(private $api: SpNewsService) {
    super()
  }

  getAllData(params: {
    page: number
    limit: number
    sort?: string
    order?: string
    filters?: string
  }): Observable<GridResponse<ISpNews>> {
    return this.$api.getAllPagination(params)
  }
}
