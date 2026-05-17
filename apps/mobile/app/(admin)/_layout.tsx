import { Stack, Redirect } from 'expo-router';
import { useAuthStore } from '../../src/features/auth/store/authStore';
import { LoadingScreen } from '../../src/shared/components';

export default function AdminLayout() {
  const { profile, isLoading } = useAuthStore();

  if (isLoading) return <LoadingScreen />;
  if (!profile || profile.role !== 'admin') return <Redirect href="/(auth)/login" />;

  return <Stack screenOptions={{ headerShown: false }} />;
}
