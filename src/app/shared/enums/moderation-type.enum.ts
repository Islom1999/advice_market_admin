export enum ModerationType {
  role_client_success = 'role_client_success',
  role_advice_success = 'role_advice_success',
  advice_documents_added = 'advice_documents_added',
  advice_service_added = 'advice_service_added',
  advice_documents_updated = 'advice_documents_updated',
  advice_service_updated = 'advice_service_updated',
  advice_moderation_pending = 'advice_moderation_pending',
  advice_moderation_success = 'advice_moderation_success',
}

export const ModerationTypeLabel: Record<ModerationType, string> = {
  [ModerationType.role_client_success]: 'Klient roli muvaffaqiyatli yakunlandi',
  [ModerationType.role_advice_success]: 'Advokat roli muvaffaqiyatli yakunlandi',
  [ModerationType.advice_documents_added]: 'Hujjatlar yuklandi',
  [ModerationType.advice_service_added]: 'Xizmatlar qo\'shildi',
  [ModerationType.advice_documents_updated]: 'Hujjatlar yangilandi',
  [ModerationType.advice_service_updated]: 'Xizmatlar yangilandi',
  [ModerationType.advice_moderation_pending]: 'Moderatsiya jarayonida',
  [ModerationType.advice_moderation_success]: 'Moderatsiya muvaffaqiyatli yakunlandi',
}
