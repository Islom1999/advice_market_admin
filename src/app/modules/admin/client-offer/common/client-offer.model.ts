import { IBaseModel } from 'app/core/services/bace.model'

export enum OfferStatus {
  sended = 'sended',
  readed = 'readed',
  saved = 'saved',
  doned = 'doned',
}

export interface IClientOffer extends IBaseModel {
  title: string
  description: string
  phone: number
  offer_status: OfferStatus
  client_user_id?: string
}
