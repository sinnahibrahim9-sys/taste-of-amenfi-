import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '@/lib/site'

export function SiteFooter() {
  return (
    <>
      <footer className="relative border-t border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-3 md:px-10">
          <div className="flex flex-col gap-2">
            <span className="font-serif text-3xl">Taste of Amenfi</span>
            <span className="text-sm text-muted-foreground">Fine Ghanaian dining since day one.</span>
          </div>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <span className="text-xs uppercase tracking-[0.3em] text-primary">Visit</span>
            <span>Main Street, Wassa Akropong</span>
            <span>Western Region, Ghana</span>
          </div>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <span className="text-xs uppercase tracking-[0.3em] text-primary">Hours</span>
            <span>Mon — Sun · 11:00 — 23:00</span>
            <span>{`© ${new Date().getFullYear()} Taste of Amenfi`}</span>
          </div>
        </div>
      </footer>
      <a
        href={whatsappLink('Hello Taste of Amenfi, I would like to place an order.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order on WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_10px_40px_rgba(214,164,78,0.45)] transition-transform hover:scale-110 md:bottom-8 md:right-8"
      >
        <MessageCircle className="size-6" aria-hidden="true" />
      </a>
    </>
  )
}
