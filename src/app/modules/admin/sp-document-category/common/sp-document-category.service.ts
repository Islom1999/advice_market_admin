import { Injectable } from '@angular/core'
import { BaseCrudService, GridResponse, GridServiceMaterial } from 'app/shared'
import { Observable } from 'rxjs'
import { ISpDocumentCategory } from './sp-document-category.model'

@Injectable({
  providedIn: 'root',
})
export class SpDocumentCategoryService extends BaseCrudService<ISpDocumentCategory> {
  constructor() {
    super('admin/sp-document-category')
  }
}

@Injectable({
  providedIn: 'root',
})
export class SpDocumentCategoryGridService extends GridServiceMaterial<ISpDocumentCategory> {
  constructor(private $api: SpDocumentCategoryService) {
    super()
  }

  getAllData(params: {
    page: number
    limit: number
    sort?: string
    order?: string
    filters?: string
  }): Observable<GridResponse<ISpDocumentCategory>> {
    return this.$api.getAllPagination(params)
  }
}
