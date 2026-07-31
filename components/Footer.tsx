import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-ink-900 text-ink-100 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-rose-600 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M5.6 18.4L18.4 5.6" />
                </svg>
              </div>
              <span className="font-bold text-lg text-white">SapioOS</span>
            </div>
            <p className="text-sm text-ink-300 max-w-xs">
              The CRM NDIS providers actually want to use. Built in Australia for Australian providers.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Product</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/product" className="hover:text-rose-400">Overview</Link></li>
              <li><Link href="/why-sapio" className="hover:text-rose-400">Comparison</Link></li>
              <li><Link href="/pricing" className="hover:text-rose-400">Pricing</Link></li>
              <li><Link href="/security" className="hover:text-rose-400">Security</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-rose-400">About</Link></li>
              <li><Link href="/contact" className="hover:text-rose-400">Contact</Link></li>
              <li><Link href="/#waitlist" className="hover:text-rose-400">Join waitlist</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/legal/privacy" className="hover:text-rose-400">Privacy</Link></li>
              <li><Link href="/legal/terms" className="hover:text-rose-400">Terms</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-ink-700 mt-10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-ink-300">
            © {new Date().getFullYear()} SapioOS. Built in Australia. Data stays in Australia.
          </p>
          <p className="text-xs text-ink-300">
            ABN to be registered · hello@sapioos.com.au
          </p>
        </div>
      </div>
    </footer>
  );
}
