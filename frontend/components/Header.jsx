import Link from 'next/link'
import Image from 'next/image'
import { Cookie, Refrigerator } from 'lucide-react'
import HeaderAuth from './HeaderAuth'
import { checkUser } from '@/lib/checkUser'

const Header = async () => {
    const user = await checkUser();
  return (
    <header className='fixed top-0 w-full border-b border-stone-200 bg-stone-50/80 backdrop-blur-md z-50 supports-backdrop-filter:bg-stone-50/60'>
        <nav className='container mx-auto px-4 h-16 flex items-center justify-between'>
            <Link href={user ? '/dashboard' : '/'}>
                <Image src="/orange-logo.png" alt="Dishiq Logo" width={130} height={60} className='object-contain pt-2' />
            </Link>
            <div className='hidden md:flex items-center space-x-8 text-sm font-medium text-stone-600'>
               <Link 
                   href="/recipes" 
                   className='hover:text-orange-600 transition-colors flex items-center gap-1.5'
                >
                    <Cookie className='w-4 h-4' /> My Recipes
                </Link>
               <Link 
                    href="/pantry" 
                    className='hover:text-orange-600 transition-colors flex items-center gap-1.5'
                    >
                    <Refrigerator className='w-4 h-4' /> My Pantry
                </Link>
            </div>
            <HeaderAuth user={user} />
        </nav>
    </header>
  )
}

export default Header