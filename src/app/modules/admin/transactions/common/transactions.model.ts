import { IBaseModel } from 'app/core/services/bace.model'
import { PaymentProvider } from 'app/shared/enums/payment-provider.enum'
import { TransactionStatus } from 'app/shared/enums/transaction-status.enum'

export interface ITransaction extends IBaseModel {
  provider: PaymentProvider
  provider_label?: string
  trans_id: string
  amount: number
  prepare_id?: number
  perform_time?: string
  cancel_time?: string
  reason?: number
  state?: number
  status: TransactionStatus
  status_label?: string
  user_id: string
  order_id?: string
}
