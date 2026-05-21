'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/lib/auth-context'

export function LoginScreen() {
  const { login, error, setError } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Preencha e-mail e senha.')
      return
    }
    setLoading(true)
    try {
      await login(email, password)
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleLogin()
  }

  return (
    <div
      className="relative flex h-screen items-center justify-center overflow-hidden"
      style={{ background: '#07111f' }}
    >
      {/* Glow top right */}
      <div
        className="pointer-events-none absolute -right-[120px] -top-[120px] h-[600px] w-[600px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(26,111,212,0.14) 0%, transparent 70%)' }}
      />
      {/* Glow bottom left */}
      <div
        className="pointer-events-none absolute -bottom-[100px] -left-[100px] h-[400px] w-[400px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(58,142,245,0.08) 0%, transparent 70%)' }}
      />

      {/* Card */}
      <div
        className="relative z-10 w-[360px] rounded-2xl p-10"
        style={{
          background: '#0d1b2e',
          border: '1px solid rgba(26,111,212,0.25)',
          boxShadow: '0 24px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(26,111,212,0.08)',
        }}
      >
        {/* Logo */}
        <div className="mb-8 text-center">
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 30, color: '#e8f0f8', letterSpacing: '-0.5px' }}>
            <span style={{ color: '#3a8ef5' }}>Dev</span>Fix
          </div>
          <div style={{ marginTop: 4, fontSize: 10, letterSpacing: '0.12em', color: '#3a5f8a', fontFamily: 'Space Grotesk, sans-serif', textTransform: 'uppercase' }}>
            TechDev Solutions
          </div>
          <div style={{ marginTop: 4, fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: '#1a6fd4' }}>
            {'</>'}
          </div>
        </div>

        {/* Fields */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label style={{ display: 'block', marginBottom: 6, fontSize: 12, color: '#7a9cc5', fontFamily: 'Space Grotesk, sans-serif' }}>
              E-mail
            </label>
            <Input
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
              autoComplete="email"
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: 6, fontSize: 12, color: '#7a9cc5', fontFamily: 'Space Grotesk, sans-serif' }}>
              Senha
            </label>
            <Input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
              autoComplete="current-password"
            />
          </div>

          <button
            onClick={handleLogin}
            disabled={loading}
            style={{
              marginTop: 4,
              width: '100%',
              padding: '10px 0',
              borderRadius: 8,
              border: 'none',
              background: loading ? '#0f4a9c' : 'linear-gradient(135deg, #1a6fd4, #3a8ef5)',
              color: '#fff',
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: '0.03em',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1,
              transition: 'opacity 0.2s',
              boxShadow: '0 4px 20px rgba(26,111,212,0.35)',
            }}
          >
            {loading ? 'Entrando...' : 'Entrar no sistema'}
          </button>

          {error && (
            <div style={{ textAlign: 'center', fontSize: 12, color: '#f09595', fontFamily: 'Space Grotesk, sans-serif' }}>
              {error}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
