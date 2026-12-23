import { SignIn } from '@clerk/nextjs'

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-[#f8f7f4] flex flex-col items-center justify-start sm:justify-center gap-6 pt-8 pb-16 sm:py-16 px-4">
      <p className="text-sm text-gray-500 text-center">Welcome back to Good PDX</p>
      <SignIn />
    </div>
  )
}
