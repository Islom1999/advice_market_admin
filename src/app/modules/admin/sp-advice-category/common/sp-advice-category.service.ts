import { Injectable } from '@angular/core'
import { BaseCrudService, GridResponse, GridServiceMaterial, TableQueryDTO } from 'app/shared'
import { Observable } from 'rxjs'
import { ISpAdviceCategory } from './sp-advice-category.model'

@Injectable({
  providedIn: 'root',
})
export class SpAdviceCategoryService extends BaseCrudService<ISpAdviceCategory> {
  constructor() {
    super('admin/sp-advice-category')
  }
}

@Injectable({
  providedIn: 'root',
})
export class SpAdviceCategoryGridService extends GridServiceMaterial<ISpAdviceCategory> {
  constructor(private $api: SpAdviceCategoryService) {
    super()
  }

  getAllData(params: TableQueryDTO): Observable<GridResponse<ISpAdviceCategory>> {
    return this.$api.getAllPagination(params)
  }
}
