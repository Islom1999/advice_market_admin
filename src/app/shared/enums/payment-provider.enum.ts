export enum PaymentProvider {
  payme = 'payme',
  click = 'click',
}

export const PaymentProviderLabel: Record<PaymentProvider, string> = {
  [PaymentProvider.payme]: 'Payme',
  [PaymentProvider.click]: 'Click',
}
