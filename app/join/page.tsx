'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Button, Badge, Input } from '@/components/ui';

type AuthMode = 'login' | 'register';

function GoogleIcon(): React.ReactElement {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

function AuthForm({ mode, onSuccess }: { mode: AuthMode; onSuccess: () => void }): React.ReactElement {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Fake login - just set localStorage and redirect
    localStorage.setItem('khawat_logged_in', 'true');
    window.dispatchEvent(new Event('authChange'));
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {mode === 'register' && (
        <>
          <Input
            label="Full Name"
            type="text"
            placeholder="Amira Hassan"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            label="Business Name (optional)"
            type="text"
            placeholder="Your business name"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
          />
        </>
      )}
      <Input
        label="Email"
        type="email"
        placeholder="hello@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Input
        label="Password"
        type="password"
        placeholder="••••••••"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      {mode === 'login' && (
        <div className="flex justify-end">
          <button
            type="button"
            className="text-sm text-accent-pink hover:underline font-medium"
          >
            Forgot password?
          </button>
        </div>
      )}

      <div className="flex items-start mt-2">
        <Button type="submit" variant="primary" className="w-full">
          {mode === 'login' ? 'Sign In' : 'Create Account'}
        </Button>
      </div>
    </form>
  );
}

function SocialLogin({ onSuccess }: { onSuccess: () => void }): React.ReactElement {
  const handleGoogleLogin = () => {
    localStorage.setItem('khawat_logged_in', 'true');
    window.dispatchEvent(new Event('authChange'));
    onSuccess();
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-white px-4 text-text-body">or continue with</span>
        </div>
      </div>

      <button
        type="button"
        onClick={handleGoogleLogin}
        className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border border-border bg-white text-text-title font-medium hover:bg-bg-gray transition-colors"
      >
        <GoogleIcon />
        Google
      </button>
    </div>
  );
}

function FeatureItem({ children }: { children: React.ReactNode }): React.ReactElement {
  return (
    <div className="flex items-start gap-3">
      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-bg-soft-green flex items-center justify-center mt-0.5">
        <svg className="w-4 h-4 text-text-title" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <span className="text-text-body text-sm md:text-base leading-6">{children}</span>
    </div>
  );
}

export default function JoinPage(): React.ReactElement {
  const [mode, setMode] = useState<AuthMode>('register');
  const router = useRouter();

  const handleAuthSuccess = () => {
    router.push('/deals');
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="flex min-h-screen">
        {/* Left side - Form */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-4 py-12 md:px-8 lg:px-16">
          <div className="max-w-md mx-auto w-full">
            {/* Header */}
            <div className="flex flex-col items-start gap-3 mb-8">
              <div className="flex items-start">
                <Badge variant="pink">
                  {mode === 'login' ? 'Welcome Back' : 'Join Us'}
                </Badge>
              </div>
              <h1 className="font-heading font-semibold text-2xl sm:text-3xl md:text-4xl text-text-title tracking-tight">
                {mode === 'login' ? 'Sign in to your account' : 'Join the Khawat Network'}
              </h1>
              <p className="text-text-body text-sm md:text-base leading-6 tracking-tight">
                {mode === 'login'
                  ? 'Welcome back! Please enter your details.'
                  : 'Connect with fellow sisters in business. Grow together.'}
              </p>
            </div>

            {/* Toggle */}
            <div className="flex gap-2 p-1 bg-bg-gray rounded-xl mb-8">
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-colors ${
                  mode === 'register'
                    ? 'bg-white text-text-title shadow-sm'
                    : 'text-text-body hover:text-text-title'
                }`}
              >
                Register
              </button>
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-colors ${
                  mode === 'login'
                    ? 'bg-white text-text-title shadow-sm'
                    : 'text-text-body hover:text-text-title'
                }`}
              >
                Sign In
              </button>
            </div>

            {/* Form */}
            <AuthForm mode={mode} onSuccess={handleAuthSuccess} />

            {/* Social login */}
            <div className="mt-6">
              <SocialLogin onSuccess={handleAuthSuccess} />
            </div>

            {/* Terms */}
            {mode === 'register' && (
              <p className="mt-6 text-xs text-text-body text-center">
                By creating an account, you agree to our{' '}
                <Link href="/terms" className="text-accent-pink hover:underline">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="text-accent-pink hover:underline">
                  Privacy Policy
                </Link>
              </p>
            )}
          </div>
        </div>

        {/* Right side - Image & features */}
        <div className="hidden lg:flex w-1/2 bg-bg-soft-purple relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=1200&fit=crop"
              alt="Women collaborating"
              fill
              className="object-cover opacity-20"
            />
          </div>
          <div className="relative z-10 flex flex-col justify-center p-12 lg:p-16">
            <div className="max-w-md">
              <h2 className="font-heading font-semibold text-2xl md:text-3xl text-text-title tracking-tight mb-6">
                Empowering multicultural women in business
              </h2>
              <div className="flex flex-col gap-4">
                <FeatureItem>
                  Access exclusive member-only deals and discounts
                </FeatureItem>
                <FeatureItem>
                  Connect with over 500+ professional women
                </FeatureItem>
                <FeatureItem>
                  List your business and reach new customers
                </FeatureItem>
                <FeatureItem>
                  Join events, workshops, and networking sessions
                </FeatureItem>
              </div>

              {/* Testimonial */}
              <div className="mt-10 p-6 bg-white/80 backdrop-blur-sm rounded-2xl">
                <p className="text-text-body text-sm leading-6 mb-4">
                  &ldquo;Joining Khawat was one of the best decisions for my business.
                  The support and connections I&apos;ve made have been invaluable.&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent-pink flex items-center justify-center">
                    <span className="text-text-title font-semibold text-sm">AH</span>
                  </div>
                  <div>
                    <p className="text-text-title font-semibold text-sm">Amira Hassan</p>
                    <p className="text-text-body text-xs">Founder, Glow Studio</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
