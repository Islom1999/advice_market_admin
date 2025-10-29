import { Injectable } from '@angular/core'
import { BaseCrudService, GridResponse, GridServiceMaterial, TableQueryDTO } from 'app/shared'
import { Observable } from 'rxjs'
import { ISpDocument } from './sp-document.model'

@Injectable({
  providedIn: 'root',
})
export class SpDocumentService extends BaseCrudService<ISpDocument> {
  constructor() {
    super('admin/sp-document')
  }
}

@Injectable({
  providedIn: 'root',
})
export class SpDocumentGridService extends GridServiceMaterial<ISpDocument> {
  constructor(private $api: SpDocumentService) {
    super()
  }

  getAllData(params: TableQueryDTO): Observable<GridResponse<ISpDocument>> {
    return this.$api.getAllPagination(params)
  }
}
