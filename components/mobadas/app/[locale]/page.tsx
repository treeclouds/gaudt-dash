'use client';

//import { useRouter } from 'next/navigation';
import { useRouter } from '@/i18n/navigation';
import { useEffect } from 'react';
import { LoadingPage } from "@/components/loading";

export default function App() {

  const router = useRouter();
  
  useEffect(() => {
    router.push('/main')
    router.refresh();
  }, [])

  return (
    <LoadingPage color="primary" />
  );
}