import type { Metadata } from 'next'
import PrivacyPage from '@/components/PrivacyPage'
import { privacyMetadata } from '@/lib/privacy'

export const metadata: Metadata = privacyMetadata('en')

export default function PrivacyEn() {
  return <PrivacyPage lang="en" />
}
