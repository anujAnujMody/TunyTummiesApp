import { Redirect, Slot } from 'expo-router';
import { useAuthStore } from '../store/authStore';
import { LoadingScreen } from '../../../shared/components';

export function ParentGuard() {
  const { profile, isLoading } = useAuthStore();

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (!profile || profile.role !== 'parent') {
    return <Redirect href="/(auth)/login" />;
  }

  return <Slot />;
}
