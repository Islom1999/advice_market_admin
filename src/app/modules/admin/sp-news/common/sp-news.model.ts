import { IBaseModel } from 'app/core/services/bace.model'

export interface ISpNews extends IBaseModel {
  image: string
  title: string
  name_ru: string
  description: string
  sp_news_category_id: string
  admin_id: string
}
