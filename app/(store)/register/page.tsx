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
  full_name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email required'),
  password: z.string().min(8, 'Minimum 8 characters'),
})

type FormData = z.infer<typeof schema>

export default function RegisterPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: { data: { full_name: data.full_name } },
    })
    if (error) { toast.error(error.message); setLoading(false); return }
    toast.success('Account created! Welcome to Stickit 🎉')
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-brand-black flex items-center justify-center px-4" style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 0%, rgba(185,28,28,0.15), transparent), #0A0A0A' }}>
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <Link href="/"><StickitLogo size="lg" /></Link>
          <p className="text-white/40 mt-4 text-sm">Join the Stickit community</p>
        </div>
        <div className="glass-card p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider mb-1.5 block">Full Name</label>
              <input {...register('full_name')} placeholder="Your name" className="input-base" />
              {errors.full_name && <p className="text-xs text-red-400 mt-1">{errors.full_name.message}</p>}
            </div>
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider mb-1.5 block">Email</label>
              <input {...register('email')} type="email" placeholder="you@email.com" className="input-base" />
              {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider mb-1.5 block">Password</label>
              <input {...register('password')} type="password" placeholder="Min. 8 characters" className="input-base" />
              {errors.password && <p className="text-xs text-red-400 mt-1">{errors.password.message}</p>}
            </div>
            <button type="submit" disabled={loading} className="btn-red w-full py-4 text-base">
              {loading ? 'Creating account...' : 'Create Account 🔥'}
            </button>
          </form>
          <p className="text-center text-sm text-white/35 mt-6">
            Already have an account?{' '}
            <Link href="/login" className="text-brand-red hover:underline font-semibold">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
