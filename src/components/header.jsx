'use client'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import React from 'react'
import { cn } from '@/lib/utils'
import { H3 } from '@/components/ui/typography'
import GlassSurface from '@/components/ui/glass-surface'

const menuItems = [
    { name: 'Case Studies', href: '#link' },
    { name: 'Services', href: '#link' },
    { name: 'About', href: '#link' },
]

export const Header = () => {
    const [menuState, setMenuState] = React.useState(false)
    const [isScrolled, setIsScrolled] = React.useState(false)

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])
    return (
        <header>
            <nav
                data-state={menuState && 'active'}
                className="fixed z-20 w-full px-2">
                <GlassSurface
                    width="100%"
                    height="auto"
                    borderRadius={50}
                    saturation={1.5}
                    borderWidth={0.2}
                    // height="auto"
                    displace={4}
                    distortionScale={-180}
                    // brightness={60}
                    opacity={1}
                    // mixBlendMode="screen"
                    enableGlassEffect={isScrolled}
                    className={cn('mx-auto mt-3 max-w-6xl px-6 transition-all duration-300 lg:px-12', isScrolled && 'max-w-3xl lg:px-0 mt-6')}
                >
                    <div className="relative w-full px-5 flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-3">
                        <div className="flex w-full justify-between lg:w-auto">
                            <Link
                                href="/"
                                aria-label="home"
                                className="flex items-center space-x-2">
                                <H3>Cluvion</H3>
                            </Link>

                            <button
                                onClick={() => setMenuState(!menuState)}
                                aria-label={menuState == true ? 'Close Menu' : 'Open Menu'}
                                className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden">
                                <Menu className="in-data-[state=active]:rotate-180 in-data-[state=active]:scale-0 in-data-[state=active]:opacity-0 m-auto size-6 duration-200" />
                                <X className="in-data-[state=active]:rotate-0 in-data-[state=active]:scale-100 in-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200" />
                            </button>
                        </div>

                        <div className="absolute inset-0 m-auto hidden size-fit lg:block">
                            <ul className="flex gap-8 text-sm">
                                {menuItems.map((item, index) => (
                                    <li key={index}>
                                        <Link
                                            href={item.href}
                                            className="text-foreground hover:text-accent-foreground block duration-150">
                                            <span>{item.name}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <Button
                            variant="white"
                            text="Book a Call"
                        />
                    </div>
                </GlassSurface>

            </nav>
        </header>
    )
}