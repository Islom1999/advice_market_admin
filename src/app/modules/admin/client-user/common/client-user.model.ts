import { IBaseModel } from 'app/core/services/bace.model'

export interface IClientUser extends IBaseModel {
  bigint_id: string
  file_image_id: string
  fullname: string
  phone: number
  email: string
  description: string
  experience: string
  role: string
  region_id: string
  district_id: string
  client_advice_service: any[]
  client_advice_files: IClientAdviceFile[]
}

export interface IClientAdviceFile {
  title: string
  description: string
  file_id: string
  client_user_id: string
}
