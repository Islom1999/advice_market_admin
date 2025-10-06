import { IBaseModel } from 'app/core/services/bace.model'
import { FileType } from 'app/shared/enums/file_type'

export const FileTypeListByDocument = [{ label: FileType.pdf, value: FileType.pdf }]

export interface ISpDocument extends IBaseModel {
  file_image_id: string
  tags: string[]
  name_uz: string
  name_ru: string
  name_kr: string
  description_uz: string
  description_ru: string
  description_kr: string
  sp_document_category_id: string
  content: string
  file_type: FileType
  price: number
}

export interface ISpDocumentFields extends IBaseModel {
  name_uz: string
  name_ru: string
  name_kr: string
  key: string
  type: string
  enum_options?: EnumOption[]
  default_value?: string
  sp_document_id: string
}

export interface EnumOption {
  label: string
  value: string
}
