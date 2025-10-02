export enum OrderType {
  document_pay = 'document_pay',
  premium_pay = 'premium_pay',
}

export const OrderTypeLabel: Record<OrderType, string> = {
  [OrderType.document_pay]: 'Hujjat uchun to\'lov',
  [OrderType.premium_pay]: 'Premium obuna',
}
