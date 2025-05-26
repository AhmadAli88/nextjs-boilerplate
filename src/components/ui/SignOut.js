// components/ui/SignOut.js
'use client';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { clearUser } from '@/lib/store/slices/authSlice';
import { ROUTES } from '@/lib/config';

export function SignOut() {
  const router = useRouter();
  const dispatch = useDispatch();

  const logout = async () => {
    const Swal = (await import('sweetalert2')).default;
    
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#E6A481",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Logout",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("dummy_user");
        dispatch(clearUser());
        router.push(ROUTES.LOGIN);
      }
    });
  }

  return (
    <span
      onClick={() => {
        logout();
      }}
      className="cursor-pointer"
    >
      Log out
    </span>
  );
}