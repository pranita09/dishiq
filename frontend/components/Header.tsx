import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'
import Link from 'next/link'
import React from 'react'
import Image from 'next/image'
import { Button } from './ui/button'

const Header: React.FC = () => {
  return (
    <header className='fixed top-0 w-full border-b border-stone-200 bg-stone-50/80 backdrop-blur-md z-50 supports-backdrop-filter:bg-stone-50/60'>
        <nav className='container mx-auto px-4 h-16 flex items-center justify-between'>
            {/* <Link href="/">
                <Image src="/logo.svg" alt="Dishiq" width={100} height={100} />
            </Link> */}
            Logo
            <div>
                Nav Links
            </div>
            <div className='flex items-center space-x-4'>
                <Show when="signed-in">
                    <UserButton />
                </Show> 
                <Show when="signed-out">
                    <SignInButton mode='modal'>
                        <Button variant="ghost" className='text-stone-600 hover:text-orange-600 hover:bg-orange-50 font-medium cursor-pointer'>
                            Sign In
                        </Button>
                    </SignInButton>
                    <SignUpButton mode='modal'>
                        <Button variant="primary" className='rounded-full px-6 cursor-pointer'>
                            Get Started
                        </Button>
                    </SignUpButton>
                </Show>
            </div>
        </nav>
    </header>
  )
}

export default Header