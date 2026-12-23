'use client'

import Link from 'next/link'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { useUser, UserButton } from '@clerk/nextjs'
import { Sparkles, ArrowRight } from 'lucide-react'

const navLinks = [
  { label: 'Food', href: '/goodfood' },
  { label: 'Coffee', href: '/coffee' },
  { label: 'Arts', href: '/art' },
  { label: 'Parks', href: '/parks' },
  { label: 'History', href: '/history' },
  { label: 'Directory', href: '/directory' },
  { label: 'Blog', href: '/blog' },
]

export default function Header() {
  const { isSignedIn } = useUser()
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="bg-white/90 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-5 flex items-center justify-between h-16">
        <Link
          href="/"
          onClick={(e) => { if (pathname === '/') { e.preventDefault(); window.location.href = '/' } }}
          className="flex items-center gap-2.5"
        >
          <div className="w-7 h-7 bg-[#1d4a2f] rounded-lg flex items-center justify-center">
            <span className="text-white text-xs font-bold">G</span>
          </div>
          <span className="text-[#1d4a2f] font-bold text-lg tracking-tight">Good PDX</span>
        </Link>

        {/* Landscape phones and tablets: banner-style link beside the logo */}
        <Link
          href="/claude"
          className="hidden sm:flex lg:hidden ml-6 mr-auto items-center gap-2 rounded-lg bg-gradient-to-r from-[#d47c2f] to-[#e8a84a] text-white px-3.5 py-2 text-sm font-semibold shadow-sm whitespace-nowrap"
        >
          <Sparkles size={16} aria-hidden="true" className="shrink-0" />
          <span>Automate: Get help with Claude and M365 now!</span>
          <ArrowRight size={16} aria-hidden="true" className="shrink-0" />
        </Link>

        <Link
          href="/claude"
          className="hidden lg:inline-block ml-6 mr-auto px-3 py-1.5 text-sm font-semibold rounded-lg bg-[#fbeadb] text-[#a85a1a] hover:bg-[#d47c2f] hover:text-white transition-all whitespace-nowrap"
        >
          <span className="xl:hidden">Automate: Claude &amp; M365 help</span>
          <span className="hidden xl:inline">Automate: Get help with Claude and M365 now!</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-0.5 mr-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-2.5 py-1.5 text-gray-600 hover:text-[#1d4a2f] hover:bg-[#e8ede6] text-sm font-medium transition-all rounded-lg"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          {isSignedIn ? (
            <>
              <Link href="/account" className="text-sm text-gray-600 hover:text-[#1d4a2f] font-medium px-3 py-1.5 transition-colors">
                My Account
              </Link>
              <UserButton />
            </>
          ) : (
            <>
              <Link href="/sign-in" className="px-3 py-1.5 text-gray-600 hover:text-[#1d4a2f] font-medium transition-colors">
                Sign in
              </Link>
              <Link href="/sign-up" className="bg-[#1d4a2f] text-white px-4 py-2 rounded-xl hover:bg-[#2d6a4f] transition-colors font-semibold">
                Join
              </Link>
            </>
          )}
        </div>

        <button
          className="lg:hidden text-gray-600 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {/* Phones: full-width automation banner under the header row */}
      <Link
        href="/claude"
        className="sm:hidden flex items-center justify-center gap-2 bg-gradient-to-r from-[#d47c2f] to-[#e8a84a] text-white px-4 py-2.5 text-[13px] min-[380px]:text-sm font-semibold text-center shadow-inner"
      >
        <Sparkles size={16} aria-hidden="true" className="shrink-0" />
        <span>Automate: Get help with Claude and M365 now!</span>
        <ArrowRight size={16} aria-hidden="true" className="shrink-0" />
      </Link>

      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-5 py-4 flex flex-col gap-2">
          <Link
            href="/claude"
            onClick={() => setMenuOpen(false)}
            className="font-semibold py-1 text-[#a85a1a]"
          >
            Automate: Get help with Claude and M365 now!
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-gray-700 hover:text-[#1d4a2f] font-medium py-1"
            >
              {link.label}
            </Link>
          ))}
          <hr className="border-gray-100 my-1" />
          {isSignedIn ? (
            <>
              <Link href="/account" onClick={() => setMenuOpen(false)} className="text-gray-700 font-medium py-1">My Account</Link>
              <div className="flex items-center gap-2 py-1">
                <UserButton />
                <span className="text-sm text-gray-500">Account settings</span>
              </div>
            </>
          ) : (
            <>
              <Link href="/sign-in" onClick={() => setMenuOpen(false)} className="text-gray-700 font-medium py-1">Sign in</Link>
              <Link href="/sign-up" onClick={() => setMenuOpen(false)} className="bg-[#1d4a2f] text-white px-4 py-2.5 rounded-xl text-center font-semibold text-sm">
                Join Good PDX
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  )
}
