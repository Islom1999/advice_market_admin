export enum TransactionStatus {
  PENDING = 'PENDING',
  CREATED = 'CREATED',
  PAID = 'PAID',
  CANCELED = 'CANCELED',
}

export const TransactionStatusLabel: Record<TransactionStatus, string> = {
  [TransactionStatus.PENDING]: 'Kutilmoqda',
  [TransactionStatus.CREATED]: 'Yaratilgan',
  [TransactionStatus.PAID]: 'To\'langan',
  [TransactionStatus.CANCELED]: 'Bekor qilingan',
}
