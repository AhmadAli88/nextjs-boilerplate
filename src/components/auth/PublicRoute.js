'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { ROUTES } from '@/lib/config';
import { LoaderPageWithoutBG } from '@/components/ui/Loader';

export default function PublicRoute({ children }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [shouldShowContent, setShouldShowContent] = useState(false);
  
  // Get auth state from Redux
  const { user: reduxUser, token: reduxToken, isAuthenticated: reduxAuth } = useSelector(state => state.auth);

  useEffect(() => {
    const checkAuth = () => {
      try {
        // First check Redux state
        if (reduxAuth && reduxToken && reduxUser) {
          console.log('User already authenticated via Redux, redirecting...');
          redirectBasedOnRole(reduxUser);
          return;
        }

        // Then check localStorage
        const storedUserData = localStorage.getItem("dummy_user");
        
        if (!storedUserData) {
          console.log('No stored user data, showing public content');
          setShouldShowContent(true);
          setIsLoading(false);
          return;
        }

        const parsedUserData = JSON.parse(storedUserData);

        if (!parsedUserData.token || !parsedUserData.user) {
          console.log('Invalid stored data, showing public content');
          setShouldShowContent(true);
          setIsLoading(false);
          return;
        }

        // Check if token is expired
        try {
          const tokenParts = parsedUserData.token.split('.');
          if (tokenParts.length === 3) {
            const payload = JSON.parse(atob(tokenParts[1]));
            const currentTime = Date.now() / 1000;
            
            if (payload.exp && payload.exp < currentTime) {
              console.log('Token expired, clearing and showing public content');
              localStorage.removeItem("dummy_user");
              setShouldShowContent(true);
              setIsLoading(false);
              return;
            }
          }
        } catch (tokenError) {
          console.error('Token validation error:', tokenError);
          localStorage.removeItem("dummy_user");
          setShouldShowContent(true);
          setIsLoading(false);
          return;
        }

        console.log('User already authenticated, redirecting...');
        redirectBasedOnRole(parsedUserData.user, parsedUserData.role);

      } catch (error) {
        console.error('Public route auth check error:', error);
        setShouldShowContent(true);
        setIsLoading(false);
      }
    };

    const redirectBasedOnRole = (user, role = null) => {
      const userRole = (role || user?.userRole)?.toLowerCase();
      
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
    };

    checkAuth();
  }, [reduxAuth, reduxToken, reduxUser, router]);

  if (isLoading) {
    return <LoaderPageWithoutBG />;
  }

  if (!shouldShowContent) {
    return null; // Will redirect in useEffect
  }

  return children;
}