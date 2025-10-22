import { IBaseModel } from 'app/core/services/bace.model'
import { ModerationType } from 'app/shared/enums/moderation-type.enum'
import { UserRole } from 'app/shared/enums/user-role.enum'
import { FileType } from 'app/shared/enums/file_type'
import { OrderType } from 'app/shared/enums/order-type.enum'

export interface IClientUser extends IBaseModel {
  bigint_id?: string
  file_image_id?: string
  fullname?: string
  phone?: number
  phone_additional?: number
  username?: string
  balance?: number
  email?: string
  pinfl?: string
  document_type?: string
  series_letter?: string
  series_number?: number
  location?: unknown
  telegram_id?: string
  description?: string
  experience?: string
  moderation_type?: ModerationType | null
  role?: UserRole | null
  is_success?: boolean
  premium_type?: string
  premium_end_date?: string | Date
  otp_code?: string
  otp_code_expire?: string | Date
  is_block?: boolean
  region_id?: string
  district_id?: string
  sp_advice_category_id?: string
  client_advice_service: IClientAdviceService[]
  client_advice_files: IClientAdviceFile[]
  client_generate_documents: IClientGenerateDocument[]
  client_orders?: IClientOrder[]
}

export interface IClientAdviceService extends IBaseModel {
  file_image_id?: string
  price_from: number
  price_to: number
  client_user_id: string
  sp_advice_category_id: string
  sp_advice_service_id: string
  sp_advice_service?: ISpAdviceServiceRef
  sp_advice_category?: ISpAdviceCategoryRef
}

export interface IClientAdviceServiceCreate {
  client_user_id: string
  sp_advice_category_id: string
  sp_advice_service_id: string
  price_from: number
  price_to: number
  file_image_id?: string
}

export interface IClientAdviceServiceUpdate {
  sp_advice_category_id?: string
  sp_advice_service_id?: string
  price_from?: number
  price_to?: number
  file_image_id?: string
  client_user_id?: string
}

export interface IClientAdviceFile extends IBaseModel {
  title: string
  description: string
  file_id: string
  client_user_id: string
  file?: IFileInfo
}

export interface IClientAdviceFileCreate {
  client_user_id: string
  title: string
  description?: string
  file_id: string
}

export interface IClientAdviceFileUpdate {
  client_user_id?: string
  title?: string
  description?: string
  file_id?: string
}

export interface IClientGenerateDocument extends IBaseModel {
  file_id: string
  file_type: FileType
  sp_document_id: string
  client_user_id: string
  sp_document?: ISpDocumentRef
  client_orders?: IClientOrder[]
}

export interface IClientOrder extends IBaseModel {
  order_type: OrderType
  price: number
  sp_document_id?: string
  client_generate_document_id?: string
  sp_premium_plan_id?: string
  client_user_id: string
  sp_document?: ISpDocumentRef
  client_generate_document?: IClientGenerateDocument
  sp_premium_plan?: ISpPremiumPlanRef
}

export interface IFileInfo extends IBaseModel {
  file_type: FileType
  folder_name: string
  file_name: string
  file_orginal_name?: string
  file_used_type: string
  used: boolean
}

export interface ISpAdviceServiceRef {
  id: string
  name_uz?: string
  name_ru?: string
  name_kr?: string
}

export interface ISpAdviceCategoryRef {
  id: string
  name_uz?: string
  name_ru?: string
  name_kr?: string
}

export interface ISpDocumentRef {
  id: string
  title_uz?: string
  title_ru?: string
  title_kr?: string
}

export interface ISpPremiumPlanRef {
  id: string
  title?: string
  description?: string
  price?: number
  period?: number
}

export interface IClientUserUpdateDto {
  fullname?: string
  balance?: number
  phone?: number
  email?: string
  pinfl?: string
  moderation_type?: ModerationType | null
  role?: UserRole | null
  description?: string
  experience?: string
}

export interface IAddBalanceRequest {
  balance: number
  client_user_id: string
}
