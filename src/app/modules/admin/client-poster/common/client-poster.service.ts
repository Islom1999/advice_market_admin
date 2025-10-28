import { Injectable } from '@angular/core'
import { BaseCrudService, GridResponse, GridServiceMaterial } from 'app/shared'
import { Observable } from 'rxjs'
import { map } from 'rxjs/operators'
import { IClientPoster } from './client-poster.model'

@Injectable({
  providedIn: 'root',
})
export class ClientPosterService extends BaseCrudService<IClientPoster> {
  constructor() {
    super('admin/client-poster')
  }

  normalizePoster = (poster: IClientPoster): IClientPoster => ({
    ...poster,
    description: poster?.description ?? poster?.dascription,
  })

  override getById(id: string): Observable<IClientPoster> {
    return super.getById(id).pipe(map(this.normalizePoster))
  }

  override create(data: Partial<IClientPoster>): Observable<IClientPoster> {
    return super.create(data).pipe(map(this.normalizePoster))
  }

  override update(id: string, data: Partial<IClientPoster>): Observable<IClientPoster> {
    return super.update(id, data).pipe(map(this.normalizePoster))
  }
}

@Injectable({
  providedIn: 'root',
})
export class ClientPosterGridService extends GridServiceMaterial<IClientPoster> {
  constructor(private $api: ClientPosterService) {
    super()
  }

  getAllData(params: {
    page: number
    limit: number
    sort?: string
    order?: string
    filters?: string
  }): Observable<GridResponse<IClientPoster>> {
    return this.$api.getAllPagination(params).pipe(
      map((response) => ({
        ...response,
        data: response.data?.map(this.$api.normalizePoster),
      })),
    )
  }
}
