import type { Metadata } from 'next'
import PrivacyPage from '@/components/PrivacyPage'
import { privacyMetadata } from '@/lib/privacy'

export const metadata: Metadata = privacyMetadata('sv')

export default function PrivacySv() {
  return <PrivacyPage lang="sv" />
}
