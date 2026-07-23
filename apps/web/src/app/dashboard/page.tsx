import { fetchCurrentUser } from '@/lib/api'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
  const user = await fetchCurrentUser()

  if (!user) {
    // Token présent mais invalide/expiré ou backend indisponible
    // On efface la session côté client via la route logout plutôt que de boucler
    redirect('/login?error=session_expired')
  }

  return (
    <main style={{ padding: '48px', color: '#f1f5f9' }}>
      <h1>Bonjour, {user.name} 👋</h1>
      <p style={{ color: '#94a3b8', marginTop: '8px' }}>Dashboard à venir — Sprint 4.</p>
    </main>
  )
}
