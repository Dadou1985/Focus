import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001'

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const cookieStore = await cookies()
  if (cookieStore.get('mode_token')) {
    redirect('/dashboard')
  }

  const { error } = await searchParams

  return (
    <main style={styles.container}>
      <div style={styles.card}>
        <div style={styles.logo}>M</div>
        <h1 style={styles.title}>Mode</h1>
        <p style={styles.subtitle}>Travaillez dans le bon état d&apos;esprit.</p>

        {error === 'oauth_denied' && (
          <p style={styles.error}>Connexion annulée. Réessayez.</p>
        )}
        {error === 'session_expired' && (
          <p style={styles.error}>Session expirée. Reconnectez-vous.</p>
        )}

        <a href={`${API_URL}/auth/google`} style={styles.button}>
          <GoogleIcon />
          Se connecter avec Google
        </a>
      </div>
    </main>
  )
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"
        fill="#4285F4"
      />
      <path
        d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"
        fill="#34A853"
      />
      <path
        d="M3.964 10.707A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.707V4.961H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.039l3.007-2.332z"
        fill="#FBBC05"
      />
      <path
        d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.96L3.964 7.293C4.672 5.163 6.656 3.58 9 3.58z"
        fill="#EA4335"
      />
    </svg>
  )
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px',
  },
  card: {
    background: '#1e2333',
    borderRadius: '16px',
    padding: '48px 40px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '16px',
    width: '100%',
    maxWidth: '400px',
    border: '1px solid #2d3348',
  },
  logo: {
    width: '56px',
    height: '56px',
    borderRadius: '14px',
    background: '#6366f1',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '28px',
    fontWeight: '700',
    color: '#fff',
  },
  title: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#f1f5f9',
    margin: 0,
  },
  subtitle: {
    fontSize: '15px',
    color: '#94a3b8',
    textAlign: 'center',
    marginBottom: '8px',
  },
  button: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    background: '#fff',
    color: '#1e293b',
    padding: '12px 24px',
    borderRadius: '8px',
    fontWeight: '500',
    fontSize: '15px',
    textDecoration: 'none',
    width: '100%',
    justifyContent: 'center',
    marginTop: '8px',
    transition: 'opacity 0.15s',
  },
  error: {
    color: '#f87171',
    fontSize: '14px',
    background: '#450a0a',
    padding: '10px 16px',
    borderRadius: '8px',
    width: '100%',
    textAlign: 'center',
  },
}
