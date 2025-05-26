'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { ROUTES } from '@/lib/config';
import { LoaderPageWithoutBG } from '@/components/ui/Loader';

export default function ProtectedRoute({ children, requiredRole = null }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // Get auth state from Redux
  const { user: reduxUser, token: reduxToken, isAuthenticated: reduxAuth } = useSelector(state => state.auth);

  useEffect(() => {
    const checkAuth = () => {
      try {
        // First check Redux state
        if (reduxAuth && reduxToken) {
          console.log('User authenticated via Redux');
          setIsAuthenticated(true);
          setIsLoading(false);
          return;
        }

        // Then check localStorage as fallback
        const storedUserData = localStorage.getItem("dummy_user");
        console.log('Stored user data:', storedUserData);
        
        if (!storedUserData) {
          console.log('No stored user data, redirecting to login');
          setIsAuthenticated(false);
          setIsLoading(false);
          return;
        }

        const parsedUserData = JSON.parse(storedUserData);
        console.log('Parsed user data:', parsedUserData);

        if (!parsedUserData.token) {
          console.log('No token found, redirecting to login');
          setIsAuthenticated(false);
          setIsLoading(false);
          return;
        }

        // Check token expiration
        try {
          const tokenParts = parsedUserData.token.split('.');
          if (tokenParts.length === 3) {
            const payload = JSON.parse(atob(tokenParts[1]));
            const currentTime = Date.now() / 1000;
            
            if (payload.exp && payload.exp < currentTime) {
              console.log('Token expired, clearing storage');
              localStorage.removeItem("dummy_user");
              setIsAuthenticated(false);
              setIsLoading(false);
              return;
            }
          }
        } catch (tokenError) {
          console.error('Token validation error:', tokenError);
          localStorage.removeItem("dummy_user");
          setIsAuthenticated(false);
          setIsLoading(false);
          return;
        }

        // Check role-based access if requiredRole is specified
        if (requiredRole && parsedUserData.role) {
          const userRole = parsedUserData.role.toLowerCase();
          const required = requiredRole.toLowerCase();
          
          const roleHierarchy = {
            'superadmin': 4,
            'admin': 3,
            'manager': 2,
            'user': 1
          };
          
          const userLevel = roleHierarchy[userRole] || 0;
          const requiredLevel = roleHierarchy[required] || 0;
          
          if (userLevel < requiredLevel) {
            console.log(`Insufficient role: ${userRole} < ${required}`);
            // Redirect to appropriate dashboard based on user's role
            setTimeout(() => {
              switch (userRole) {
                case 'admin':
                case 'superadmin':
                  router.replace(ROUTES.ADMIN_DASHBOARD);
                  break;
                case 'manager':
                  router.replace(ROUTES.MANAGER_DASHBOARD);
                  break;
                case 'user':
                  router.replace(ROUTES.USER_DASHBOARD);
                  break;
                default:
                  router.replace(ROUTES.DASHBOARD);
              }
            }, 100);
            return;
          }
        }

        console.log('User authenticated successfully');
        setIsAuthenticated(true);
        setIsLoading(false);

      } catch (error) {
        console.error('Auth check error:', error);
        setIsAuthenticated(false);
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [reduxAuth, reduxToken, router, requiredRole]);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      console.log('Redirecting to login...');
      router.replace(ROUTES.LOGIN);
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) {
    return <LoaderPageWithoutBG />;
  }

  if (!isAuthenticated) {
    return null; // Will redirect in useEffect
  }

  return children;
}