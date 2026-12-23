import { SignUp } from '@clerk/nextjs'

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-[#f8f7f4] flex items-start sm:items-center justify-center pt-8 pb-16 sm:py-16 px-4">
      <SignUp />
    </div>
  )
}
