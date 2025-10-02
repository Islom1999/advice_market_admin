import { Injectable } from '@angular/core'
import { BaseCrudService, GridResponse, GridServiceMaterial } from 'app/shared'
import { Observable } from 'rxjs'
import { map } from 'rxjs/operators'
import { PaymentProviderLabel } from 'app/shared/enums/payment-provider.enum'
import { TransactionStatusLabel } from 'app/shared/enums/transaction-status.enum'
import { ITransaction } from './transactions.model'

@Injectable({
  providedIn: 'root',
})
export class TransactionsService extends BaseCrudService<ITransaction> {
  constructor() {
    super('admin/transactions')
  }
}

@Injectable({
  providedIn: 'root',
})
export class TransactionsGridService extends GridServiceMaterial<ITransaction> {
  constructor(private $api: TransactionsService) {
    super()
  }

  getAllData(params: {
    page: number
    limit: number
    sort?: string
    order?: string
    filters?: string
  }): Observable<GridResponse<ITransaction>> {
    return this.$api.getAllPagination(params).pipe(
      map((response) => ({
        ...response,
        data: response.data?.map((item) => ({
          ...item,
          provider_label: PaymentProviderLabel[item.provider] ?? item.provider,
          status_label: TransactionStatusLabel[item.status] ?? item.status,
        })),
      })),
    )
  }
}
