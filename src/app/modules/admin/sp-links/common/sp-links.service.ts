import { Injectable } from '@angular/core'
import { BaseCrudService, GridResponse, GridServiceMaterial, TableQueryDTO } from 'app/shared'
import { Observable } from 'rxjs'
import { ISpLinks } from './sp-links.model'

@Injectable({
  providedIn: 'root',
})
export class SpLinksService extends BaseCrudService<ISpLinks> {
  constructor() {
    super('admin/sp-links')
  }
}

@Injectable({
  providedIn: 'root',
})
export class SpLinksGridService extends GridServiceMaterial<ISpLinks> {
  constructor(private $api: SpLinksService) {
    super()
  }

  getAllData(params: TableQueryDTO): Observable<GridResponse<ISpLinks>> {
    return this.$api.getAllPagination(params)
  }
}
