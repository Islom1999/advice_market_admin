export enum UserRole {
  CLIENT = 'CLIENT',
  ADVICE = 'ADVICE',
  NOTARIUS = 'NOTARIUS',
  MEDIATOR = 'MEDIATOR',
  JURIST = 'JURIST',
}

export const UserRoleLabel: Record<UserRole, string> = {
  [UserRole.CLIENT]: 'Klient',
  [UserRole.ADVICE]: 'Maslahatchi',
  [UserRole.NOTARIUS]: 'Notarius',
  [UserRole.MEDIATOR]: 'Mediator',
  [UserRole.JURIST]: 'Yurist',
}
