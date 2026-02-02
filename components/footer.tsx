import Link from "next/link"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-secondary border-t border-border">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Logo & Tagline */}
          <div className="flex flex-col items-center md:items-start">
            <Image
              src="/images/image.png"
              alt="Zizi The Bakester Logo"
              width={120}
              height={120}
              className="object-contain mb-4"
            />
            <p className="text-muted-foreground text-center md:text-left">
              Handcrafted with love in Windsor, Ontario
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h4 className="font-semibold text-lg mb-4 text-foreground">Quick Links</h4>
            <div className="flex flex-col gap-3">
              <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                Home
              </Link>
              <Link href="/menu" className="text-muted-foreground hover:text-foreground transition-colors">
                Our Menu
              </Link>
              <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                Contact Us
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="text-center md:text-left">
            <h4 className="font-semibold text-lg mb-4 text-foreground">Get In Touch</h4>
            <div className="flex flex-col gap-3 text-muted-foreground">
              <p>Windsor, Ontario, Canada</p>
              <Link 
                href="mailto:hello@zizithebakester.com" 
                className="hover:text-foreground transition-colors"
              >
                hello@zizithebakester.com
              </Link>
              <p>Custom orders welcome!</p>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Zizi The Bakester. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
