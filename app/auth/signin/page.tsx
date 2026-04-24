import type { Metadata } from 'next'
import { SignInClient } from './SignInClient'

export const metadata: Metadata = { title: 'Iniciar sesión' }

export default function SignInPage() {
  return <SignInClient />
}
