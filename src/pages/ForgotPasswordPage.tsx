import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Building2,
  Mail,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  KeyRound,
} from 'lucide-react';

const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

const ForgotPasswordPage = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.forgot-container',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
      );

      gsap.fromTo(
        '.forgot-icon',
        { scale: 0, rotate: -180 },
        { scale: 1, rotate: 0, duration: 0.5, ease: 'back.out(2)', delay: 0.2 }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Reset password for:', data.email);
    setIsLoading(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div ref={pageRef} className="min-h-screen bg-gray-50 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="section-container py-4">
            <Link to="/" className="flex items-center gap-3 group w-fit">
              <div className="w-10 h-10 bg-lime rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <Building2 className="w-6 h-6 text-dark" />
              </div>
              <span className="font-sora font-bold text-xl text-dark">SpaceFinder</span>
            </Link>
          </div>
        </header>

        {/* Success Content */}
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="forgot-container bg-white rounded-3xl shadow-xl p-10 max-w-md w-full text-center">
            <div className="forgot-icon w-20 h-20 bg-lime rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-dark" />
            </div>
            <h2 className="text-2xl font-sora font-bold text-dark mb-4">
              Check your email
            </h2>
            <p className="text-gray-500 mb-8">
              We&apos;ve sent a password reset link to your email address. Please check 
              your inbox and follow the instructions to reset your password.
            </p>
            <Link to="/signin" className="btn-primary inline-flex">
              Back to Sign In
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div ref={pageRef} className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="section-container py-4">
          <Link to="/" className="flex items-center gap-3 group w-fit">
            <div className="w-10 h-10 bg-lime rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              <Building2 className="w-6 h-6 text-dark" />
            </div>
            <span className="font-sora font-bold text-xl text-dark">SpaceFinder</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="forgot-container bg-white rounded-3xl shadow-xl p-8 sm:p-10 max-w-md w-full">
          {/* Icon */}
          <div className="forgot-icon w-16 h-16 bg-lime/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <KeyRound className="w-8 h-8 text-dark" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-sora font-bold text-dark mb-4 text-center">
            Forgot your password?
          </h2>
          <p className="text-gray-500 text-center mb-8">
            No worries! Enter your email address and we&apos;ll send you a link to 
            reset your password.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-dark mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  {...register('email')}
                  type="email"
                  placeholder="you@example.com"
                  className={`w-full pl-12 pr-4 py-4 bg-gray-100 rounded-xl text-dark placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-lime transition-all ${
                    errors.email ? 'ring-2 ring-red-500' : ''
                  }`}
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-dark/30 border-t-dark rounded-full animate-spin" />
              ) : (
                <>
                  Send Reset Link
                  <ArrowRight className="w-5 h-5 ml-2" />
                </>
              )}
            </button>
          </form>

          {/* Back to Sign In */}
          <div className="mt-8 text-center">
            <Link
              to="/signin"
              className="inline-flex items-center gap-2 text-gray-500 hover:text-dark transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Sign In
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ForgotPasswordPage;
