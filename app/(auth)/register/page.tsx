'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import { APP_NAME, DISABILITY_TYPES } from '@/lib/constants';
import { api } from '@/lib/api';
import { setToken } from '@/lib/auth';

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [accountType, setAccountType] = useState<'regular' | 'disability'>('regular');
  const [disabilityType, setDisabilityType] = useState('');
  const [disabilityProof, setDisabilityProof] = useState<File | null>(null);
  const [disabilityProofPreview, setDisabilityProofPreview] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleProofUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('File size must be less than 5MB');
        return;
      }
      setDisabilityProof(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setDisabilityProofPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    if (accountType === 'disability') {
      if (!disabilityType) {
        setError('Please select your disability type');
        return;
      }
      if (!disabilityProof) {
        setError('Please upload proof of disability');
        return;
      }
    }

    setIsLoading(true);

    try {
      // In a real app, you would upload the file and send disability info
      const response: any = await api.register(email, password, username);
      setToken(response.token);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="w-full max-w-2xl relative z-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-block text-2xl sm:text-3xl font-bold gradient-text hover:scale-105 transition-transform mb-4">
            <span className="text-3xl sm:text-4xl">🔗</span> {APP_NAME}
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mt-4">Create Account 🚀</h1>
          <p className="text-text-secondary mt-2 text-sm sm:text-base">Start building your awesome link-in-bio</p>
        </div>

        <Card className="shine-effect shadow-xl border border-slate-700/50">
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-600 px-4 py-3 rounded-lg" role="alert">
                {error}
              </div>
            )}

            {/* Account Type Selection */}
            <fieldset>
              <legend className="block text-sm font-medium text-text-primary mb-3">
                Account Type
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setAccountType('regular')}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${
                    accountType === 'regular'
                      ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20'
                      : 'border-slate-700 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">👤</span>
                    <div>
                      <h3 className="font-semibold text-text-primary">Regular Account</h3>
                      <p className="text-sm text-text-secondary">Standard features</p>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setAccountType('disability')}
                  className={`p-4 rounded-xl border-2 transition-all text-left relative overflow-hidden ${
                    accountType === 'disability'
                      ? 'border-emerald-500 bg-gradient-to-br from-primary/20 to-emerald-500/10 shadow-xl shadow-emerald-500/30 scale-105'
                      : 'border-slate-700 hover:border-emerald-500/50'
                  }`}
                >
                  {accountType === 'disability' && (
                    <div className="absolute top-2 right-2 bg-primary text-white text-xs font-bold px-2 py-1 rounded-full">
                      FREE
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">♿</span>
                    <div>
                      <h3 className="font-semibold text-text-primary">Disability Account</h3>
                      <p className="text-sm text-primary font-medium">Free premium features ✨</p>
                    </div>
                  </div>
                </button>
              </div>
            </fieldset>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                autoComplete="email"
              />

              <Input
                label="Username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value.toLowerCase().replaceAll(/[^a-z0-9_]/g, ''))}
                placeholder="yourname"
                required
                autoComplete="username"
                pattern="[a-z0-9_]+"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                autoComplete="new-password"
                minLength={8}
              />

              <Input
                label="Confirm Password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                required
                autoComplete="new-password"
                minLength={8}
              />
            </div>

            {/* Disability-specific fields */}
            {accountType === 'disability' && (
              <div className="space-y-4 sm:space-y-6 p-4 sm:p-6 bg-primary/5 rounded-xl border border-primary/20 animate-fadeInUp">
                <div className="flex items-center gap-2 text-primary font-semibold text-sm sm:text-base">
                  <span className="text-lg sm:text-xl">ℹ️</span>
                  <span>Disability Verification Required</span>
                </div>

                <div>
                  <label htmlFor="disability-type" className="block text-sm font-medium text-text-primary mb-2">
                    Type of Disability <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="disability-type"
                    value={disabilityType}
                    onChange={(e) => setDisabilityType(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-text-primary focus:border-primary focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all"
                    required={accountType === 'disability'}
                  >
                    <option value="">Select disability type</option>
                    {DISABILITY_TYPES.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                  {disabilityType && (
                    <p className="mt-2 text-xs sm:text-sm text-text-secondary leading-relaxed">
                      {DISABILITY_TYPES.find(t => t.value === disabilityType)?.description}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="disability-proof" className="block text-sm font-medium text-text-primary mb-2">
                    Proof of Disability <span className="text-red-500">*</span>
                  </label>
                  <p className="text-xs sm:text-sm text-text-secondary mb-3">
                    Upload a document such as: medical certificate, disability ID card, or official documentation (Max 5MB)
                  </p>
                  
                  {disabilityProofPreview ? (
                    <div className="space-y-3">
                      <div className="relative border-2 border-primary/30 rounded-lg overflow-hidden bg-slate-800">
                        <img
                          src={disabilityProofPreview}
                          alt="Disability proof preview"
                          className="w-full h-48 sm:h-56 object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setDisabilityProof(null);
                            setDisabilityProofPreview('');
                          }}
                          className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition-colors shadow-lg"
                          aria-label="Remove image"
                        >
                          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                      <p className="text-sm text-primary text-center font-medium">
                        ✓ Document uploaded successfully
                      </p>
                    </div>
                  ) : (
                    <label
                      htmlFor="disability-proof"
                      className="flex flex-col items-center justify-center w-full h-40 sm:h-48 border-2 border-dashed border-slate-700 rounded-lg cursor-pointer hover:border-primary/50 hover:bg-slate-800/50 transition-all bg-slate-800/30"
                    >
                      <span className="sr-only">Upload disability proof document</span>
                      <div className="flex flex-col items-center justify-center pt-5 pb-6 px-4">
                        <svg className="w-10 h-10 sm:w-12 sm:h-12 text-text-secondary mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                        <p className="mb-2 text-xs sm:text-sm text-text-secondary text-center">
                          <span className="font-semibold">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-text-secondary/70">
                          PNG, JPG, PDF (Max 5MB)
                        </p>
                      </div>
                      <input
                        id="disability-proof"
                        type="file"
                        accept="image/*,.pdf"
                        onChange={handleProofUpload}
                        className="hidden"
                        required={accountType === 'disability'}
                      />
                    </label>
                  )}
                </div>

                <div className="bg-slate-800/50 p-3 sm:p-4 rounded-lg border border-slate-700">
                  <p className="text-xs text-text-secondary leading-relaxed">
                    🔒 Your information is confidential and will only be used for verification purposes. 
                    We respect your privacy and handle all data according to our privacy policy.
                  </p>
                </div>
              </div>
            )}

            <Button type="submit" className="w-full text-base sm:text-lg py-3 sm:py-4 font-semibold" disabled={isLoading}>
              {isLoading ? 'Creating account...' : 'Sign Up'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-text-secondary">
              Already have an account?{' '}
              <Link href="/login" className="text-primary hover:text-primary-hover transition-colors font-medium">
                Sign In
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
