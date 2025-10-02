export enum HistoryType {
  ower = 'ower',
  payment_balance = 'payment_balance',
  set_balance = 'set_balance',
  pay_document = 'pay_document',
  pay_premium = 'pay_premium',
}

export const HistoryTypeLabel: Record<HistoryType, string> = {
  [HistoryType.ower]: 'Egalik o\'zgarishi',
  [HistoryType.payment_balance]: 'Balans to\'lovi',
  [HistoryType.set_balance]: 'Balans qo\'shildi',
  [HistoryType.pay_document]: 'Hujjat uchun to\'lov',
  [HistoryType.pay_premium]: 'Premium to\'lovi',
}
