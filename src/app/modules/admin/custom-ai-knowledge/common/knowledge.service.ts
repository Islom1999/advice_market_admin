import { Injectable } from '@angular/core'
import { BaseCrudService, GridResponse, GridServiceMaterial } from 'app/shared'
import { Observable } from 'rxjs'
import { IKnowledgeDocument, KnowledgeUploadResponse } from './knowledge.model'

@Injectable({
  providedIn: 'root',
})
export class KnowledgeService extends BaseCrudService<IKnowledgeDocument> {
  constructor() {
    super('admin/custom-ai/knowledge/documents')
  }

  uploadDocument(payload: FormData): Observable<KnowledgeUploadResponse> {
    return this.baseApi.post<KnowledgeUploadResponse>(
      'admin/custom-ai/knowledge/upload',
      payload,
      {
        headers: {
          // Let the browser set the correct multipart boundary automatically
        },
      },
    )
  }
}

@Injectable({
  providedIn: 'root',
})
export class KnowledgeGridService extends GridServiceMaterial<IKnowledgeDocument> {
  constructor(private $api: KnowledgeService) {
    super()
  }

  getAllData(params: {
    page: number
    limit: number
    sort?: string
    order?: string
    filters?: string
  }): Observable<GridResponse<IKnowledgeDocument>> {
    return this.$api.getAllPagination(params)
  }
}
