import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Building2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Github,
  Chrome,
  CheckCircle2,
} from 'lucide-react';

const signInSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  rememberMe: z.boolean().optional(),
});

type SignInFormData = z.infer<typeof signInSchema>;

const SignInPage = () => {
  const navigate = useNavigate();
  const pageRef = useRef<HTMLDivElement>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left panel animation
      gsap.fromTo(
        '.auth-left-panel',
        { x: -100, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      );

      // Right panel animation
      gsap.fromTo(
        '.auth-right-panel',
        { x: 100, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.1 }
      );

      // Form elements stagger
      gsap.fromTo(
        '.auth-form-element',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out', delay: 0.3 }
      );

      // Floating shapes
      gsap.to('.floating-shape', {
        y: -20,
        duration: 3,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        stagger: 0.5,
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const onSubmit = async (data: SignInFormData) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Sign in data:', data);
    setIsLoading(false);
    setShowSuccess(true);
    
    // Redirect after success
    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-lime flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-dark rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
            <CheckCircle2 className="w-12 h-12 text-lime" />
          </div>
          <h2 className="text-3xl font-sora font-bold text-dark mb-2">Welcome Back!</h2>
          <p className="text-dark/70">Redirecting to your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div ref={pageRef} className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="auth-left-panel hidden lg:flex lg:w-1/2 bg-dark relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 border border-lime rounded-full" />
          <div className="absolute bottom-20 right-20 w-96 h-96 border border-lime rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-lime rounded-full" />
        </div>

        {/* Floating Shapes */}
        <div className="floating-shape absolute top-32 right-32 w-16 h-16 bg-lime rounded-2xl rotate-12" />
        <div className="floating-shape absolute bottom-48 left-24 w-12 h-12 bg-lime/60 rounded-xl -rotate-12" />
        <div className="floating-shape absolute top-1/2 right-16 w-8 h-8 bg-lime/40 rounded-lg rotate-45" />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-lime rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              <Building2 className="w-7 h-7 text-dark" />
            </div>
            <span className="font-sora font-bold text-2xl text-white">SpaceFinder</span>
          </Link>

          <div className="max-w-md">
            <h2 className="text-4xl font-sora font-bold text-white mb-6">
              Welcome back to <span className="text-lime">SpaceFinder</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Sign in to access your dashboard, manage your listings, and discover 
              new commercial spaces for your business.
            </p>

            {/* Stats */}
            <div className="flex gap-8 mt-10">
              <div>
                <p className="text-3xl font-sora font-bold text-lime">2,500+</p>
                <p className="text-gray-500 text-sm">Spaces Listed</p>
              </div>
              <div>
                <p className="text-3xl font-sora font-bold text-lime">1,200+</p>
                <p className="text-gray-500 text-sm">Active Users</p>
              </div>
            </div>
          </div>

          <p className="text-gray-500 text-sm">
            © 2024 SpaceFinder. All rights reserved.
          </p>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="auth-right-panel flex-1 flex items-center justify-center bg-white p-6 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <Link to="/" className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="w-10 h-10 bg-lime rounded-xl flex items-center justify-center">
              <Building2 className="w-6 h-6 text-dark" />
            </div>
            <span className="font-sora font-bold text-xl text-dark">SpaceFinder</span>
          </Link>

          <div className="auth-form-element text-center mb-8">
            <h1 className="text-3xl font-sora font-bold text-dark mb-2">
              Sign in to your account
            </h1>
            <p className="text-gray-500">
              Don&apos;t have an account?{' '}
              <Link to="/signup" className="text-lime font-semibold hover:underline">
                Sign up
              </Link>
            </p>
          </div>

          {/* Social Login */}
          <div className="auth-form-element grid grid-cols-2 gap-4 mb-6">
            <button className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-gray-200 rounded-xl text-dark font-medium transition-all duration-300 hover:border-lime hover:bg-lime/5">
              <Chrome className="w-5 h-5" />
              <span className="text-sm">Google</span>
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-gray-200 rounded-xl text-dark font-medium transition-all duration-300 hover:border-lime hover:bg-lime/5">
              <Github className="w-5 h-5" />
              <span className="text-sm">GitHub</span>
            </button>
          </div>

          <div className="auth-form-element relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">Or continue with email</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Email Field */}
            <div className="auth-form-element">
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

            {/* Password Field */}
            <div className="auth-form-element">
              <label className="block text-sm font-medium text-dark mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  {...register('password')}
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  className={`w-full pl-12 pr-12 py-4 bg-gray-100 rounded-xl text-dark placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-lime transition-all ${
                    errors.password ? 'ring-2 ring-red-500' : ''
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-dark transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>
              )}
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="auth-form-element flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  {...register('rememberMe')}
                  type="checkbox"
                  className="w-5 h-5 rounded border-gray-300 text-lime focus:ring-lime cursor-pointer"
                />
                <span className="text-sm text-gray-600">Remember me</span>
              </label>
              <Link
                to="/forgot-password"
                className="text-sm text-lime font-medium hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="auth-form-element w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-dark/30 border-t-dark rounded-full animate-spin" />
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-5 h-5 ml-2" />
                </>
              )}
            </button>
          </form>

          {/* Back to Home */}
          <div className="auth-form-element mt-8 text-center">
            <Link to="/" className="text-sm text-gray-500 hover:text-dark transition-colors">
              ← Back to home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
