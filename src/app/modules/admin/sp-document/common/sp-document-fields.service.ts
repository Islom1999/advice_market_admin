import { Injectable } from '@angular/core'
import { BaseCrudService, GridResponse, GridServiceMaterial } from 'app/shared'
import { Observable } from 'rxjs'
import { ISpDocument, ISpDocumentFields } from './sp-document.model'
import { IPagination } from 'app/core/services/bace.model'

@Injectable({
  providedIn: 'root',
})
export class SpDocumentFieldsService extends BaseCrudService<ISpDocumentFields> {
  constructor() {
    super('admin/sp-document-fields')
  }

  getParentByIdPagination(id: string, params: any): Observable<IPagination<ISpDocumentFields>> {
    return this.baseApi.get<IPagination<ISpDocumentFields>>(
      `${this.endpoint}/by-parent/pagination/${id}`,
      { params },
    )
  }
}

@Injectable({
  providedIn: 'root',
})
export class SpDocumentFieldsGridService extends GridServiceMaterial<ISpDocumentFields> {
  public parentId!: string
  constructor(private $api: SpDocumentFieldsService) {
    super()
  }

  getAllData(params: {
    page: number
    limit: number
    sort?: string
    order?: string
    filters?: string
  }): Observable<GridResponse<ISpDocumentFields>> {
    return this.$api.getParentByIdPagination(this.parentId, params)
  }
}
