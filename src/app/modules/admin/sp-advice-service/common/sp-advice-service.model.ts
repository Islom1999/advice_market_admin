import { IBaseModel } from 'app/core/services/bace.model'

export interface ISpAdviceService extends IBaseModel {
  name_uz: string
  name_ru: string
  name_kr: string
  file_image_id: string
  description_uz: string
  description_ru: string
  description_kr: string
}
