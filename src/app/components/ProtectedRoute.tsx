import { Navigate } from 'react-router';
import { useAdmin } from '@/app/contexts/AdminContext';
import { ReactNode } from 'react';

interface ProtectedRouteProps {
  readonly children: ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated } = useAdmin();

  if (!isAuthenticated) {
    return <Navigate to="/admincr123" replace />;
  }

  return <>{children}</>;
}
