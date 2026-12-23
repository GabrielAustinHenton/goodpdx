import { UserProfile } from '@clerk/nextjs'

export const metadata = {
  title: 'My Account — Good PDX',
  robots: { index: false },
}

export default function AccountPage() {
  return (
    <div className="min-h-screen bg-[#f8f7f4] flex flex-col items-center justify-start gap-6 pt-8 pb-16 sm:py-16 px-4">
      <h1 className="text-2xl font-bold text-[#1d4a2f]">My Account</h1>
      <UserProfile path="/account" />
    </div>
  )
}
