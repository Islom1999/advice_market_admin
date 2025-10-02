export enum UserRole {
  CLIENT = 'CLIENT',
  ADVICE = 'ADVICE',
  NOTARIUS = 'NOTARIUS',
}

export const UserRoleLabel: Record<UserRole, string> = {
  [UserRole.CLIENT]: 'Klient',
  [UserRole.ADVICE]: 'Maslahatchi',
  [UserRole.NOTARIUS]: 'Notarius',
}
