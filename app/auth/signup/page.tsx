import { SignUpForm } from "@/components/auth/signup-form"
import Link from "next/link"

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left side - Image */}
      <div className="hidden lg:block lg:flex-1 relative">
        <img
          src="/fashion-collection-women.jpg"
          alt="Fashion collection"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, rgba(224, 133, 67, 0.3) 0%, rgba(137, 81, 41, 0.5) 50%, rgba(84, 8, 8, 0.7) 100%)`,
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center text-white text-center p-8">
          <div>
            <h3 className="text-3xl font-bold mb-4">Start Your Style Journey</h3>
            <p className="text-lg opacity-90">
              Create your account and get access to exclusive collections and personalized recommendations
            </p>
          </div>
        </div>
      </div>

      {/* Right side - Form */}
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
              Create your account
            </h2>
            <p className="mt-2 text-gray-600">Join B-jahan Boutique and discover premium fashion</p>
          </div>

          <SignUpForm />

          {/* Footer */}
          <div className="text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <Link href="/auth/signin" className="font-medium hover:underline" style={{ color: "#E08543" }}>
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
