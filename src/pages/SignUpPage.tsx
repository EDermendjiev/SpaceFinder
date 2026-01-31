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
  ArrowLeft,
  User,
  Building,
  Store,
  CheckCircle2,
  Github,
  Chrome,
} from 'lucide-react';

const step1Schema = z.object({
  role: z.enum(['business', 'property']),
});

const step2Schema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
});

const step3Schema = z.object({
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
  agreeTerms: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the terms and conditions',
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

type Step1Data = z.infer<typeof step1Schema>;
type Step2Data = z.infer<typeof step2Schema>;
type Step3Data = z.infer<typeof step3Schema>;

const steps = [
  { number: 1, title: 'Select Role', description: 'Choose your account type' },
  { number: 2, title: 'Personal Info', description: 'Tell us about yourself' },
  { number: 3, title: 'Security', description: 'Create your password' },
];

const SignUpPage = () => {
  const navigate = useNavigate();
  const pageRef = useRef<HTMLDivElement>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState<Partial<Step1Data & Step2Data & Step3Data>>({});

  const step1Form = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
  });

  const step2Form = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
  });

  const step3Form = useForm<Step3Data>({
    resolver: zodResolver(step3Schema),
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.signup-container',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
      );

      gsap.fromTo(
        '.step-indicator',
        { scale: 0 },
        { scale: 1, duration: 0.4, stagger: 0.1, ease: 'back.out(2)', delay: 0.2 }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleStep1Submit = (data: Step1Data) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setCurrentStep(2);
  };

  const handleStep2Submit = (data: Step2Data) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setCurrentStep(3);
  };

  const handleStep3Submit = async (data: Step3Data) => {
    setIsLoading(true);
    const finalData = { ...formData, ...data };
    console.log('Sign up data:', finalData);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsLoading(false);
    setShowSuccess(true);
    
    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

  const goBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-lime flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-dark rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
            <CheckCircle2 className="w-12 h-12 text-lime" />
          </div>
          <h2 className="text-3xl font-sora font-bold text-dark mb-2">Account Created!</h2>
          <p className="text-dark/70">Welcome to SpaceFinder. Redirecting...</p>
        </div>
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
        <div className="signup-container w-full max-w-2xl">
          {/* Progress Steps */}
          <div className="mb-10">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.number} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div
                      className={`step-indicator w-12 h-12 rounded-full flex items-center justify-center font-sora font-bold text-lg transition-all duration-300 ${
                        currentStep >= step.number
                          ? 'bg-lime text-dark'
                          : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      {currentStep > step.number ? (
                        <CheckCircle2 className="w-6 h-6" />
                      ) : (
                        step.number
                      )}
                    </div>
                    <div className="mt-2 text-center hidden sm:block">
                      <p
                        className={`font-medium text-sm ${
                          currentStep >= step.number ? 'text-dark' : 'text-gray-400'
                        }`}
                      >
                        {step.title}
                      </p>
                      <p className="text-xs text-gray-400">{step.description}</p>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`w-16 sm:w-24 h-1 mx-2 sm:mx-4 transition-all duration-300 ${
                        currentStep > step.number ? 'bg-lime' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-10">
            {/* Step 1: Role Selection */}
            {currentStep === 1 && (
              <form onSubmit={step1Form.handleSubmit(handleStep1Submit)}>
                <h2 className="text-2xl sm:text-3xl font-sora font-bold text-dark mb-4 text-center">
                  I want to...
                </h2>
                <p className="text-gray-500 text-center mb-8">
                  Select how you&apos;ll use SpaceFinder
                </p>

                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  <label
                    className={`relative p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                      step1Form.watch('role') === 'business'
                        ? 'border-lime bg-lime/5'
                        : 'border-gray-200 hover:border-lime/50'
                    }`}
                  >
                    <input
                      {...step1Form.register('role')}
                      type="radio"
                      value="business"
                      className="hidden"
                    />
                    <div className="flex flex-col items-center text-center">
                      <div
                        className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-colors ${
                          step1Form.watch('role') === 'business'
                            ? 'bg-lime'
                            : 'bg-gray-100'
                        }`}
                      >
                        <Store
                          className={`w-8 h-8 ${
                            step1Form.watch('role') === 'business'
                              ? 'text-dark'
                              : 'text-gray-500'
                          }`}
                        />
                      </div>
                      <h3 className="font-sora font-bold text-lg text-dark mb-2">
                        Find a Space
                      </h3>
                      <p className="text-sm text-gray-500">
                        I&apos;m looking for commercial space for my business
                      </p>
                    </div>
                    {step1Form.watch('role') === 'business' && (
                      <div className="absolute top-4 right-4 w-6 h-6 bg-lime rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4 text-dark" />
                      </div>
                    )}
                  </label>

                  <label
                    className={`relative p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                      step1Form.watch('role') === 'property'
                        ? 'border-lime bg-lime/5'
                        : 'border-gray-200 hover:border-lime/50'
                    }`}
                  >
                    <input
                      {...step1Form.register('role')}
                      type="radio"
                      value="property"
                      className="hidden"
                    />
                    <div className="flex flex-col items-center text-center">
                      <div
                        className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-colors ${
                          step1Form.watch('role') === 'property'
                            ? 'bg-lime'
                            : 'bg-gray-100'
                        }`}
                      >
                        <Building
                          className={`w-8 h-8 ${
                            step1Form.watch('role') === 'property'
                              ? 'text-dark'
                              : 'text-gray-500'
                          }`}
                        />
                      </div>
                      <h3 className="font-sora font-bold text-lg text-dark mb-2">
                        List a Space
                      </h3>
                      <p className="text-sm text-gray-500">
                        I have commercial property to rent or lease
                      </p>
                    </div>
                    {step1Form.watch('role') === 'property' && (
                      <div className="absolute top-4 right-4 w-6 h-6 bg-lime rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4 text-dark" />
                      </div>
                    )}
                  </label>
                </div>

                {step1Form.formState.errors.role && (
                  <p className="text-center text-red-500 text-sm mb-4">
                    {step1Form.formState.errors.role.message}
                  </p>
                )}

                <button type="submit" className="w-full btn-primary">
                  Continue
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>

                <p className="mt-6 text-center text-gray-500">
                  Already have an account?{' '}
                  <Link to="/signin" className="text-lime font-semibold hover:underline">
                    Sign in
                  </Link>
                </p>
              </form>
            )}

            {/* Step 2: Personal Info */}
            {currentStep === 2 && (
              <form onSubmit={step2Form.handleSubmit(handleStep2Submit)}>
                <button
                  type="button"
                  onClick={goBack}
                  className="flex items-center gap-2 text-gray-500 hover:text-dark transition-colors mb-6"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </button>

                <h2 className="text-2xl sm:text-3xl font-sora font-bold text-dark mb-4">
                  Tell us about yourself
                </h2>
                <p className="text-gray-500 mb-8">
                  We&apos;ll use this information to personalize your experience
                </p>

                {/* Full Name */}
                <div className="mb-5">
                  <label className="block text-sm font-medium text-dark mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      {...step2Form.register('fullName')}
                      type="text"
                      placeholder="John Doe"
                      className={`w-full pl-12 pr-4 py-4 bg-gray-100 rounded-xl text-dark placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-lime transition-all ${
                        step2Form.formState.errors.fullName ? 'ring-2 ring-red-500' : ''
                      }`}
                    />
                  </div>
                  {step2Form.formState.errors.fullName && (
                    <p className="mt-1 text-sm text-red-500">
                      {step2Form.formState.errors.fullName.message}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="mb-5">
                  <label className="block text-sm font-medium text-dark mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      {...step2Form.register('email')}
                      type="email"
                      placeholder="you@example.com"
                      className={`w-full pl-12 pr-4 py-4 bg-gray-100 rounded-xl text-dark placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-lime transition-all ${
                        step2Form.formState.errors.email ? 'ring-2 ring-red-500' : ''
                      }`}
                    />
                  </div>
                  {step2Form.formState.errors.email && (
                    <p className="mt-1 text-sm text-red-500">
                      {step2Form.formState.errors.email.message}
                    </p>
                  )}
                </div>

                {/* Phone (Optional) */}
                <div className="mb-8">
                  <label className="block text-sm font-medium text-dark mb-2">
                    Phone Number <span className="text-gray-400">(Optional)</span>
                  </label>
                  <input
                    {...step2Form.register('phone')}
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-4 bg-gray-100 rounded-xl text-dark placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-lime transition-all"
                  />
                </div>

                <button type="submit" className="w-full btn-primary">
                  Continue
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>
              </form>
            )}

            {/* Step 3: Password */}
            {currentStep === 3 && (
              <form onSubmit={step3Form.handleSubmit(handleStep3Submit)}>
                <button
                  type="button"
                  onClick={goBack}
                  className="flex items-center gap-2 text-gray-500 hover:text-dark transition-colors mb-6"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </button>

                <h2 className="text-2xl sm:text-3xl font-sora font-bold text-dark mb-4">
                  Create your password
                </h2>
                <p className="text-gray-500 mb-8">
                  Secure your account with a strong password
                </p>

                {/* Password */}
                <div className="mb-5">
                  <label className="block text-sm font-medium text-dark mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      {...step3Form.register('password')}
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Create a strong password"
                      className={`w-full pl-12 pr-12 py-4 bg-gray-100 rounded-xl text-dark placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-lime transition-all ${
                        step3Form.formState.errors.password ? 'ring-2 ring-red-500' : ''
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-dark transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  {step3Form.formState.errors.password && (
                    <p className="mt-1 text-sm text-red-500">
                      {step3Form.formState.errors.password.message}
                    </p>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="mb-5">
                  <label className="block text-sm font-medium text-dark mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      {...step3Form.register('confirmPassword')}
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Confirm your password"
                      className={`w-full pl-12 pr-12 py-4 bg-gray-100 rounded-xl text-dark placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-lime transition-all ${
                        step3Form.formState.errors.confirmPassword
                          ? 'ring-2 ring-red-500'
                          : ''
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-dark transition-colors"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  {step3Form.formState.errors.confirmPassword && (
                    <p className="mt-1 text-sm text-red-500">
                      {step3Form.formState.errors.confirmPassword.message}
                    </p>
                  )}
                </div>

                {/* Terms */}
                <div className="mb-8">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      {...step3Form.register('agreeTerms')}
                      type="checkbox"
                      className="w-5 h-5 mt-0.5 rounded border-gray-300 text-lime focus:ring-lime cursor-pointer"
                    />
                    <span className="text-sm text-gray-600">
                      I agree to the{' '}
                      <Link to="#" className="text-lime hover:underline">
                        Terms of Service
                      </Link>{' '}
                      and{' '}
                      <Link to="#" className="text-lime hover:underline">
                        Privacy Policy
                      </Link>
                    </span>
                  </label>
                  {step3Form.formState.errors.agreeTerms && (
                    <p className="mt-1 text-sm text-red-500">
                      {step3Form.formState.errors.agreeTerms.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="w-6 h-6 border-2 border-dark/30 border-t-dark rounded-full animate-spin" />
                  ) : (
                    <>
                      Create Account
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </>
                  )}
                </button>
              </form>
            )}

            {/* Social Login (only on step 1) */}
            {currentStep === 1 && (
              <>
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500">
                      Or sign up with
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-gray-200 rounded-xl text-dark font-medium transition-all duration-300 hover:border-lime hover:bg-lime/5">
                    <Chrome className="w-5 h-5" />
                    <span className="text-sm">Google</span>
                  </button>
                  <button className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-gray-200 rounded-xl text-dark font-medium transition-all duration-300 hover:border-lime hover:bg-lime/5">
                    <Github className="w-5 h-5" />
                    <span className="text-sm">GitHub</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default SignUpPage;
