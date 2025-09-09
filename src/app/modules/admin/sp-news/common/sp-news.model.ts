import { IBaseModel } from 'app/core/services/bace.model'

export interface ISpNews extends IBaseModel {
  tags: string[]
  file_image_id: string
  title: string
  description: string
  sp_news_category_id: string
  admin_id: string
}
