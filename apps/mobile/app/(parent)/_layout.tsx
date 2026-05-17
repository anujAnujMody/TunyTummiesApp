import { Stack, Redirect } from 'expo-router';
import { useAuthStore } from '../../src/features/auth/store/authStore';
import { LoadingScreen } from '../../src/shared/components';

export default function ParentLayout() {
  const { profile, isLoading } = useAuthStore();

  if (isLoading) return <LoadingScreen />;
  if (!profile || profile.role !== 'parent') return <Redirect href="/(auth)/login" />;

  return <Stack screenOptions={{ headerShown: false }} />;
}
