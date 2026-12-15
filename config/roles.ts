// Role-based access control configuration

export enum UserRole {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  PARENT = 'PARENT',
  STUDENT = 'STUDENT',
}

export const roleHierarchy: Record<UserRole, number> = {
  [UserRole.ADMIN]: 4,
  [UserRole.TEACHER]: 3,
  [UserRole.PARENT]: 2,
  [UserRole.STUDENT]: 1,
};

export const rolePermissions: Record<UserRole, string[]> = {
  [UserRole.ADMIN]: [
    'manage_users',
    'manage_trials',
    'view_analytics',
    'system_settings',
  ],
  [UserRole.TEACHER]: [
    'manage_students',
    'create_trials',
    'view_class_analytics',
  ],
  [UserRole.PARENT]: ['view_student_progress', 'view_grades'],
  [UserRole.STUDENT]: ['view_own_progress', 'submit_work'],
};

export const hasPermission = (role: UserRole, permission: string): boolean => {
  return rolePermissions[role]?.includes(permission) ?? false;
};

export const canAccess = (
  userRole: UserRole,
  requiredRole: UserRole
): boolean => {
  return roleHierarchy[userRole] >= roleHierarchy[requiredRole];
};
