import { SignInForm } from "@/components/auth/signin-form"
import Link from "next/link"

export default function SignInPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left side - Form */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          {/* Header */}
          <div className="text-center">
            <Link href="/" className="flex items-center justify-center space-x-2 mb-8">
              <div className="h-10 w-10 rounded-full" style={{ backgroundColor: "#E08543" }} />
              <span className="text-2xl font-bold" style={{ color: "#540808" }}>
                B-jahan Boutique
              </span>
            </Link>
            <h2 className="text-3xl font-bold" style={{ color: "#540808" }}>
              Welcome back
            </h2>
            <p className="mt-2 text-gray-600">Sign in to your account to continue shopping</p>
          </div>

          <SignInForm />

          {/* Footer */}
          <div className="text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <Link href="/auth/signup" className="font-medium hover:underline" style={{ color: "#E08543" }}>
                Sign up here
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right side - Image */}
      <div className="hidden lg:block lg:flex-1 relative">
        <img
          src="/fashion-model-women.jpg"
          alt="Fashion model"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, rgba(84, 8, 8, 0.7) 0%, rgba(137, 81, 41, 0.5) 50%, rgba(224, 133, 67, 0.3) 100%)`,
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center text-white text-center p-8">
          <div>
            <h3 className="text-3xl font-bold mb-4">Discover Premium Fashion</h3>
            <p className="text-lg opacity-90">
              Join thousands of fashion enthusiasts who trust B-jahan Boutique for their style needs
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
