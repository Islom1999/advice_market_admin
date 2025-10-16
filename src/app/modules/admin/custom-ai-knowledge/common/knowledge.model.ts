export interface IKnowledgeDocument {
  id: string
  file_id: string
  title: string
  language: string | null
  original_filename: string
  stored_filename: string
  mime_type: string
  file_size: number
  chunk_count: number
  meta_data: Record<string, unknown> | null
  created_at: string
  updated_at: string
}

export interface KnowledgeUploadResponse {
  documentId: string
  title: string
  chunkCount: number
}
