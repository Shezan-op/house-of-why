import React from 'react';
import { Lock } from 'lucide-react';

export type RoleName = 'learner' | 'instructor' | 'admin' | 'owner';

export type PermissionKey =
  | 'courses:view'
  | 'courses:enroll'
  | 'assignments:submit'
  | 'profile:manage'
  | 'admin:manage_courses'
  | 'admin:manage_roles';

export const ROLE_PERMISSIONS: Record<RoleName, PermissionKey[]> = {
  learner: ['courses:view', 'courses:enroll', 'assignments:submit', 'profile:manage'],
  instructor: [
    'courses:view',
    'courses:enroll',
    'assignments:submit',
    'profile:manage',
    'admin:manage_courses',
  ],
  admin: [
    'courses:view',
    'courses:enroll',
    'assignments:submit',
    'profile:manage',
    'admin:manage_courses',
    'admin:manage_roles',
  ],
  owner: [
    'courses:view',
    'courses:enroll',
    'assignments:submit',
    'profile:manage',
    'admin:manage_courses',
    'admin:manage_roles',
  ],
};

export function hasPermission(role: RoleName | undefined, permission: PermissionKey): boolean {
  if (!role) return false;
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}

export function AccessRestricted({
  title = 'Access Restricted',
  description = 'You do not have permission to view this section.',
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div
      role="alert"
      className="mx-auto max-w-md rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-8 text-center space-y-3"
    >
      <Lock className="mx-auto h-8 w-8 text-[var(--how-accent)]" aria-hidden="true" />
      <h2 className="text-[20px] font-bold text-[var(--how-text)]">{title}</h2>
      <p className="text-[14px] text-[var(--how-text-muted)]">{description}</p>
    </div>
  );
}

interface PermissionGuardProps {
  role: RoleName | undefined;
  permission: PermissionKey;
  fallback?: React.ReactNode;
  children: React.ReactNode;
}

export function PermissionGuard({
  role,
  permission,
  fallback,
  children,
}: PermissionGuardProps) {
  if (!hasPermission(role, permission)) {
    return <>{fallback ?? <AccessRestricted />}</>;
  }
  return <>{children}</>;
}
