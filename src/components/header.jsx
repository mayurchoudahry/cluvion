"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

function Header() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const navItems = [
        { name: "Services", href: "#services" },
        { name: "Portfolio", href: "#portfolio" },
        { name: "Pricing", href: "#pricing" },
        { name: "About", href: "#about" }
    ]

    return (
        <motion.header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                isScrolled 
                    ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50" 
                    : "bg-transparent"
            }`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6 }}
        >
            <div className="container mx-auto px-6">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <motion.div
                        className="flex items-center"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.2 }}
                    >
                        <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            Cluvion
                        </h1>
                    </motion.div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        {navItems.map((item, index) => (
                            <motion.a
                                key={item.name}
                                href={item.href}
                                className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                                    isScrolled ? "text-gray-700" : "text-gray-900"
                                }`}
                                whileHover={{ y: -2 }}
                                transition={{ duration: 0.2 }}
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                {item.name}
                            </motion.a>
                        ))}
                    </nav>

                    {/* Desktop CTA Button */}
                    <div className="hidden md:flex items-center space-x-4">
                        <Button 
                            variant="outline" 
                            className="border-blue-600 text-blue-600 hover:bg-blue-50"
                        >
                            Contact
                        </Button>
                        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                            Get Started
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle mobile menu"
                    >
                        {isMobileMenuOpen ? (
                            <X className="h-6 w-6 text-gray-700" />
                        ) : (
                            <Menu className="h-6 w-6 text-gray-700" />
                        )}
                    </button>
                </div>

                {/* Mobile Navigation */}
                <motion.div
                    className={`md:hidden overflow-hidden ${isMobileMenuOpen ? "max-h-96" : "max-h-0"}`}
                    initial={false}
                    animate={{ 
                        height: isMobileMenuOpen ? "auto" : 0,
                        opacity: isMobileMenuOpen ? 1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                >
                    <div className="py-4 space-y-4 border-t border-gray-200/50">
                        {navItems.map((item, index) => (
                            <motion.a
                                key={item.name}
                                href={item.href}
                                className="block text-gray-700 hover:text-blue-600 font-medium transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ 
                                    opacity: isMobileMenuOpen ? 1 : 0, 
                                    x: isMobileMenuOpen ? 0 : -20 
                                }}
                                transition={{ delay: index * 0.1 }}
                            >
                                {item.name}
                            </motion.a>
                        ))}
                        <div className="flex flex-col space-y-2 pt-4">
                            <Button 
                                variant="outline" 
                                className="border-blue-600 text-blue-600 hover:bg-blue-50 w-full"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Contact
                            </Button>
                            <Button 
                                className="bg-blue-600 hover:bg-blue-700 text-white w-full"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Get Started
                            </Button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.header>
    )
}

export default Header