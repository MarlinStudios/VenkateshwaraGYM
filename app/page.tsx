import type { Metadata } from 'next'
import { FitnessSite } from '@/components/fitness-site'

export const metadata: Metadata = {
  title: {
    absolute: 'Venkateshwara Health & Fitness Club · Ichalkaranji',
  },
  description: 'Train stronger at Venkateshwara Health & Fitness Club in Ichalkaranji. Discover personal training, strength and conditioning, group workouts, coaches and membership options.',
  alternates: {
    canonical: '/',
  },
}

export default function Page() {
  return <FitnessSite />
}
