import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <svg className="w-5 h-5" viewBox="0 0 76 65" fill="none">
                <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" fill="currentColor" />
              </svg>
              <span className="font-semibold text-lg">Vercel</span>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-black">
                Products <ChevronDown className="w-4 h-4" />
              </button>
              <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-black">
                Resources <ChevronDown className="w-4 h-4" />
              </button>
              <Link href="#" className="text-sm text-gray-600 hover:text-black">
                Enterprise
              </Link>
              <Link href="#" className="text-sm text-gray-600 hover:text-black">
                Docs
              </Link>
              <Link href="#" className="text-sm text-gray-600 hover:text-black">
                Pricing
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="text-sm">
              Log In
            </Button>
            <Button variant="ghost" size="sm" className="text-sm">
              Contact
            </Button>
            <Button size="sm" className="bg-black text-white hover:bg-gray-800">
              Sign Up
            </Button>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-center gap-2 text-sm">
          <span className="text-blue-600">New</span>
          <span className="text-gray-700">AI Gateway is now generally available - Global load-balancer now free</span>
          <Button variant="ghost" size="sm" className="h-6 px-2 text-xs bg-black text-white hover:bg-gray-800">
            Go to Guides →
          </Button>
        </div>
      </div>
    </header>
  )
}
