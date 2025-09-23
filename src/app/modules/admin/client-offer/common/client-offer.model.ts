import { IBaseModel } from 'app/core/services/bace.model'

export interface IClientOffer extends IBaseModel {
  title: string
  description: string
  phone: number
  offer_status: string
  client_user_id?: string
}
