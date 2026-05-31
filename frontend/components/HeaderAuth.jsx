'use client'

import { Show, SignInButton, SignUpButton } from '@clerk/nextjs'
import { Button } from './ui/button'
import UserDropdown from './UserDropdown'

export default function HeaderAuth() {
  return (
    <div className="flex items-center space-x-4">
      <Show when="signed-in">
        <UserDropdown />
      </Show>
      <Show when="signed-out">
        <SignInButton mode="modal">
          <Button
            variant="ghost"
            className="text-stone-600 hover:text-orange-600 hover:bg-orange-50 font-medium cursor-pointer"
          >
            Sign In
          </Button>
        </SignInButton>
        <SignUpButton mode="modal">
          <Button variant="primary" className="rounded-full px-6 cursor-pointer">
            Get Started
          </Button>
        </SignUpButton>
      </Show>
    </div>
  )
}
