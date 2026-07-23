import { useState, useRef, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ChevronDown, Sparkles } from 'lucide-react';
import { NAV_ITEMS, COMPANY } from '@/constants';
import { useScrollPosition } from '@/hooks';
import { useConsultation } from '@/context/ConsultationContext';
import { dropdownVariants, dropdownItemVariants, easeOut } from '@/animations';
import Button from '@/components/ui/Button';

interface MegaMenu {
  title: string;
  items: readonly { label: string; to: string }[];
}

export default function Navbar() {
  const scrolled = useScrollPosition(30);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<number | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const location = useLocation();
  const { open } = useConsultation();

  const handleEnter = (idx: number) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setHoveredIdx(idx);
  };

  const handleLeave = () => {
    closeTimer.current = setTimeout(() => setHoveredIdx(null), 150);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-line bg-[var(--c-navbar-bg)] backdrop-blur-xl shadow-soft'
            : 'bg-transparent'
        }`}
        onMouseLeave={handleLeave}
      >
        <nav className="container-page flex h-16 items-center justify-between lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5" onClick={() => setHoveredIdx(null)}>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary text-white shadow-primary">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="text-xl font-bold tracking-tight text-ink">{COMPANY.name}</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item, idx) => {
  const mega = (item as unknown as { mega?: MegaMenu[] }).mega;
  const isActive = location.pathname.startsWith(item.to);
  return (
                <div
                  key={item.label}
                  onMouseEnter={() => handleEnter(idx)}
                  className="relative"
                >
                  <Link
                    to={item.to}
                    className={`flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                      isActive ? 'text-primary' : 'text-ink-light hover:text-ink'
                    }`}
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5 opacity-60" />
                  </Link>

                  <AnimatePresence>
                    {hoveredIdx === idx && mega && (
                      <motion.div
                        variants={dropdownVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3"
                        onMouseEnter={() => handleEnter(idx)}
                      >
                        <div className="w-[560px] rounded-2xl border border-line bg-white p-6 shadow-xl">
                          <div className="grid grid-cols-3 gap-6">
                            {mega.map((section) => (
                              <div key={section.title}>
                                <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-ink-muted">
                                  {section.title}
                                </h4>
                                <ul className="space-y-1">
                                  {section.items.map((sub) => (
                                    <motion.li key={sub.label} variants={dropdownItemVariants}>
                                      <Link
                                        to={sub.to}
                                        onClick={() => setHoveredIdx(null)}
                                        className="block rounded-lg px-3 py-2 text-sm text-ink-light transition-colors hover:bg-primary-bg hover:text-primary"
                                      >
                                        {sub.label}
                                      </Link>
                                    </motion.li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link to="/contact" className="text-sm font-medium text-ink-light transition-colors hover:text-ink">
              Contact
            </Link>
            <Button size="sm" onClick={() => open()}>
              Book Consultation
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            className="rounded-lg p-2 text-ink lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: easeOut }}
              className="overflow-hidden border-t border-line bg-white lg:hidden"
            >
              <div className="container-page max-h-[80vh] overflow-y-auto py-4 no-scrollbar">
                {NAV_ITEMS.map((item, idx) => {
  const mega = (item as unknown as { mega?: MegaMenu[] }).mega;
  const isOpen = mobileSubmenu === idx;
  return (
                    <div key={item.label} className="border-b border-line py-2">
                      <button
                        onClick={() => setMobileSubmenu(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between py-2 text-base font-semibold text-ink"
                      >
                        {item.label}
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                      <AnimatePresence>
                        {isOpen && mega && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: easeOut }}
                            className="overflow-hidden"
                          >
                            {mega.map((section) => (
                              <div key={section.title} className="py-2">
                                <h4 className="mb-1 px-2 text-xs font-bold uppercase tracking-wider text-ink-muted">
                                  {section.title}
                                </h4>
                                {section.items.map((sub) => (
                                  <Link
                                    key={sub.label}
                                    to={sub.to}
                                    onClick={() => setMobileOpen(false)}
                                    className="block rounded-lg px-2 py-2 text-sm text-ink-light hover:bg-primary-bg hover:text-primary"
                                  >
                                    {sub.label}
                                  </Link>
                                ))}
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
                <div className="flex flex-col gap-3 py-4">
                  <Button variant="outline" onClick={() => { setMobileOpen(false); open(); }} className="w-full">
                    Book Consultation
                  </Button>
                  <Link to="/contact" onClick={() => setMobileOpen(false)}>
                    <Button variant="ghost" className="w-full">Contact Us</Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <div className="h-16 lg:h-20" />
    </>
  );
}
