import { IBaseModel } from 'app/core/services/bace.model'
import { UserRole } from 'app/shared/enums/user-role.enum'

export interface ISpPremiumPlan extends IBaseModel {
  name_uz: string
  name_ru: string
  name_kr: string
  description_uz: string
  description_ru: string
  description_kr: string
  price: number
  premium_date: number
  ai_chat_limit: number
  user_role: UserRole
}
