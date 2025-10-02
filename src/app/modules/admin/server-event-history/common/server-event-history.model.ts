import { IBaseModel } from 'app/core/services/bace.model'
import { HistoryType } from 'app/shared/enums/history-type.enum'

export interface IServerEventHistory extends IBaseModel {
  history_type: HistoryType
  history_type_label?: string
  key: string
  value: unknown
  user_id?: string
}
