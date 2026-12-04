import React from 'react';
import {
  createRootRoute,
  createRoute,
  createRouter,
  Navigate,
  Outlet,
} from '@tanstack/react-router';
import { AppShell } from '@/components/layout/AppShell';
import { useAuth } from '@/features/auth/AuthContext';
import { HomePage } from '@/routes/HomePage';
import {
  AuthCallbackPage,
  EmailVerificationPage,
  ForgotPasswordPage,
  LoginPage,
  ResetPasswordPage,
  SignupPage,
} from '@/routes/AuthPages';
import { DashboardPage } from '@/routes/DashboardPage';
import { CatalogPage } from '@/routes/CatalogPage';
import { CourseOverviewPage } from '@/routes/CourseOverviewPage';
import { LearningPage } from '@/routes/LearningPage';
import { AssignmentPage } from '@/routes/AssignmentPage';
import { ProfilePage } from '@/routes/ProfilePage';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) {
    return <div className="py-16 text-center text-[var(--how-text-muted)]">Loading session...</div>;
  }
  if (!user) {
    return <Navigate to="/login" />;
  }
  return <>{children}</>;
}

const rootRoute = createRootRoute({
  component: () => (
    <AppShell>
      <Outlet />
    </AppShell>
  ),
  notFoundComponent: () => (
    <div className="py-16 text-center space-y-3">
      <h1 className="text-[32px] font-bold">Page not found</h1>
      <p className="text-[var(--how-text-muted)]">The page you requested does not exist.</p>
    </div>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const loginRoute = createRoute({ getParentRoute: () => rootRoute, path: '/login', component: LoginPage });
const signupRoute = createRoute({ getParentRoute: () => rootRoute, path: '/signup', component: SignupPage });
const forgotRoute = createRoute({ getParentRoute: () => rootRoute, path: '/forgot-password', component: ForgotPasswordPage });
const resetRoute = createRoute({ getParentRoute: () => rootRoute, path: '/reset-password', component: ResetPasswordPage });
const authCallbackRoute = createRoute({ getParentRoute: () => rootRoute, path: '/auth/callback', component: AuthCallbackPage });
const verifyEmailRoute = createRoute({ getParentRoute: () => rootRoute, path: '/verify-email', component: EmailVerificationPage });

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  component: () => (
    <ProtectedRoute>
      <DashboardPage />
    </ProtectedRoute>
  ),
});

const catalogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/catalog',
  component: CatalogPage,
});

const courseOverviewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/courses/$courseSlug',
  component: CourseOverviewPage,
});

const lessonRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/courses/$courseSlug/lessons/$lessonSlug',
  component: () => (
    <ProtectedRoute>
      <LearningPage />
    </ProtectedRoute>
  ),
});

const assignmentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/courses/$courseSlug/lessons/$lessonSlug/assignment',
  component: () => (
    <ProtectedRoute>
      <AssignmentPage />
    </ProtectedRoute>
  ),
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/profile',
  component: () => (
    <ProtectedRoute>
      <ProfilePage />
    </ProtectedRoute>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  signupRoute,
  forgotRoute,
  resetRoute,
  authCallbackRoute,
  verifyEmailRoute,
  dashboardRoute,
  catalogRoute,
  courseOverviewRoute,
  lessonRoute,
  assignmentRoute,
  profileRoute,
]);

export const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
