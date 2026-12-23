import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'

const isProtectedRoute = createRouteMatcher([
  '/messages(.*)',
  '/account(.*)',
])

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) await auth.protect()
})

// Run Clerk only where the server needs it. On public pages its redirects can
// stop crawlers (search engines, OAI-AdsBot) from reaching the content.
// Any new page or route that calls auth() or currentUser() must be added here.
export const config = {
  matcher: [
    '/(api|trpc)(.*)',
    '/sign-in(.*)',
    '/sign-up(.*)',
    '/account(.*)',
    '/messages(.*)',
  ],
}
