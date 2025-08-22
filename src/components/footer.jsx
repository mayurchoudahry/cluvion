"use client"
import { Instagram, Twitter, Linkedin } from "lucide-react"
import { H3, SmallText } from '@/components/ui/typography'
import { CompactSection } from '@/components/ui/section'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <CompactSection>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <H3 className="text-white mb-4">Cluvion</H3>
            <SmallText className="text-gray-400 mb-6 max-w-md">
              Your partner in creating affordable, professional digital solutions that drive growth and engagement.
            </SmallText>
            <div className="flex space-x-4">
              <div className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors cursor-pointer">
                <Instagram className="h-5 w-5" />
              </div>
              <div className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors cursor-pointer">
                <Twitter className="h-5 w-5" />
              </div>
              <div className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors cursor-pointer">
                <Linkedin className="h-5 w-5" />
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-white transition-colors cursor-pointer">Web Solutions</li>
              <li className="hover:text-white transition-colors cursor-pointer">Social Content</li>
              <li className="hover:text-white transition-colors cursor-pointer">Growth Bundle</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-white transition-colors cursor-pointer">About</li>
              <li className="hover:text-white transition-colors cursor-pointer">Contact</li>
              <li className="hover:text-white transition-colors cursor-pointer">Portfolio</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <SmallText className="text-gray-400">&copy; 2024 Cluvion. All rights reserved.</SmallText>
        </div>
      </CompactSection>
    </footer>
  )
}
