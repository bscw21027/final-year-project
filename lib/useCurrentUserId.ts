import { useUser } from '@clerk/nextjs';

export function useCurrentUserId() {
  const { user, isLoaded } = useUser();
  return isLoaded && user ? user.id : null;
}
