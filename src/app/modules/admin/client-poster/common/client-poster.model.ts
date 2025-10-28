import { IBaseModel } from 'app/core/services/bace.model'
import { UserRole } from 'app/shared/enums/user-role.enum'

export interface IClientPoster extends IBaseModel {
  bigint_id?: number
  file_image_id?: string
  title: string
  dascription?: string
  description?: string
  fullname: string
  phone: number
  price?: number
  preferred_date_from?: Date
  preferred_date_to?: Date
  role: UserRole
  client_user_id: string
  client_user?: {
    fullname?: string
    phone?: string
  }
}
