import { Injectable } from '@angular/core'
import { BaseCrudService, GridResponse, GridServiceMaterial, TableQueryDTO } from 'app/shared'
import { Observable } from 'rxjs'
import { ISpNewsCategory } from './sp-news-category.model'

@Injectable({
  providedIn: 'root',
})
export class SpNewsCategoryService extends BaseCrudService<ISpNewsCategory> {
  constructor() {
    super('admin/sp-news-category')
  }
}

@Injectable({
  providedIn: 'root',
})
export class SpNewsCategoryGridService extends GridServiceMaterial<ISpNewsCategory> {
  constructor(private $api: SpNewsCategoryService) {
    super()
  }

  getAllData(params: TableQueryDTO): Observable<GridResponse<ISpNewsCategory>> {
    return this.$api.getAllPagination(params)
  }
}
