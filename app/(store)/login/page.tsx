'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import StickitLogo from '@/components/StickitLogo'

const schema = z.object({
  email: z.string().email('Valid email required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

type FormData = z.infer<typeof schema>

export default function LoginPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email: data.email, password: data.password })
    if (error) { toast.error(error.message || 'Error: ' + JSON.stringify(error)); setLoading(false); return }
    toast.success('Welcome back! 🔥')
    router.push('/')
    router.refresh()
  }

  return (
    <div className="min-h-screen bg-brand-black flex items-center justify-center px-4" style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 0%, rgba(185,28,28,0.15), transparent), #0A0A0A' }}>
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <Link href="/"><StickitLogo size="lg" /></Link>
          <p className="text-white/40 mt-4 text-sm">Sign in to your account</p>
        </div>
        <div className="glass-card p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider mb-1.5 block">Email</label>
              <input {...register('email')} type="email" placeholder="you@email.com" className="input-base" />
              {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider mb-1.5 block">Password</label>
              <input {...register('password')} type="password" placeholder="••••••••" className="input-base" />
              {errors.password && <p className="text-xs text-red-400 mt-1">{errors.password.message}</p>}
            </div>
            <button type="submit" disabled={loading} className="btn-red w-full py-4 text-base">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
          <p className="text-center text-sm text-white/35 mt-6">
            No account?{' '}
            <Link href="/register" className="text-brand-red hover:underline font-semibold">Create one free</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
