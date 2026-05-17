import { Redirect, Slot } from 'expo-router';
import { useAuthStore } from '../store/authStore';
import { LoadingScreen } from '../../../shared/components';

export function AdminGuard() {
  const { profile, isLoading } = useAuthStore();

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (!profile || profile.role !== 'admin') {
    return <Redirect href="/(auth)/login" />;
  }

  return <Slot />;
}
