import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { SplashScreen } from '../../src/features/auth/screens/SplashScreen';

export default function SplashRoute() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/(auth)/login');
    }, 2000);
    return () => clearTimeout(timer);
  }, [router]);

  return <SplashScreen />;
}
