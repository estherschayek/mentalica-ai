import { ProfileAdmin } from '@/components/profile-admin/profile-admin'
import { LanguageProvider } from '@/context/language-context'

export default function Page() {
  return (
    <LanguageProvider>
      <ProfileAdmin />
    </LanguageProvider>
  )
}
