import { ArrowUpRightIcon, MenuIcon, XIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import AppButton from 'src/core/components/Buttons/AppButton.tsx'
import ExternalLink from 'src/core/components/Buttons/ExternalLink.tsx'
import ThemeToggle from 'src/core/components/Controls/ThemeToggle.tsx'
import { FacebookIcon, WhatsAppIcon } from 'src/core/components/Icons/BrandIcons.tsx'
import BrixLogo from 'src/core/components/Logos/BrixLogo.tsx'
import { business } from 'src/data/business.ts'
import useActiveSection from 'src/hooks/useActiveSection.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useAppHeader from 'src/modules/header/hooks/useAppHeader.ts'
import LanguageSwitch from 'src/modules/header/views/LanguageSwitch.tsx'

const AppHeader = () => {
  const { t, to, locale } = useLocale()
  const { navItems, headerRef, isHidden, isScrolled, menuRef, openMenu, closeMenu } = useAppHeader()
  const active = useActiveSection()

  return (
    <>
      {/* Keyboard focus inside brings a hidden header back. */}
      <header
        ref={headerRef}
        className={`pointer-events-none fixed inset-x-0 top-3 z-40 transition-[translate] duration-500 ease-premium has-focus-visible:translate-y-0 md:top-4 ${isHidden ? '-translate-y-28' : ''}`}
      >
        <div className='container-page'>
          <div
            className={`header-bar pointer-events-auto flex h-(--header-height) items-center justify-between gap-3 rounded-md border pr-2 pl-4 transition-[background-color,border-color,box-shadow] duration-500 md:pl-5 ${isScrolled ? 'border-(--glass-border) bg-(--glass) shadow-(--shadow-card) backdrop-blur-xl' : 'border-transparent'}`}
          >
            <Link to={to('/')} aria-label={t.seo.brand} className='header-item rounded-sm'><BrixLogo /></Link>

            <nav aria-label={t.menu.label} className='hidden xl:block'>
              <ul className='flex items-center gap-7'>
                {navItems.map(({ id, label, path }) => (
                  <li key={id} className='header-item'>
                    <Link to={path} aria-current={active === id ? 'true' : undefined} className='nav-link inline-flex min-h-11 items-center text-[0.8125rem] font-medium tracking-wide whitespace-nowrap'>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className='flex items-center gap-1 sm:gap-2'>
              <div className='header-item flex'><ThemeToggle /></div>
              <div className='header-item'><LanguageSwitch /></div>
              <div className='header-item hidden sm:block'>
                <AppButton href={to('/#booking')} isCompact>{t.actions.bookShort}</AppButton>
              </div>
              <div className='header-item flex xl:hidden'>
                <button type='button' aria-label={t.menu.open} aria-haspopup='dialog' onClick={openMenu} className='icon-btn'>
                  <MenuIcon size={24} strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <dialog ref={menuRef} aria-label={t.menu.label} className='mobile-menu'>
        <div className='container-page flex min-h-full flex-col pb-8'>
          <div className='flex h-(--header-space) shrink-0 items-center justify-between pl-4 md:pl-5'>
            <BrixLogo />
            <button type='button' aria-label={t.menu.close} onClick={closeMenu} className='icon-btn mr-2'>
              <XIcon size={24} strokeWidth={1.6} />
            </button>
          </div>

          <nav aria-label={t.menu.label} className='my-6'>
            <ol>
              {navItems.map(({ id, label, path }, index) => (
                <li key={id} style={{ transitionDelay: `${0.15 + index * 0.05}s` }} className='mobile-menu-item border-b border-line'>
                  <Link to={path} onClick={closeMenu} className='group flex min-h-18 items-center gap-5'>
                    <span className='w-6 font-display text-sm font-bold text-neon tabular-nums'>{String(index + 1).padStart(2, '0')}</span>
                    <span className='font-display-tight text-4xl text-heading transition-colors group-hover:text-neon sm:text-5xl'>{label}</span>
                    <ArrowUpRightIcon size={22} strokeWidth={1.5} className='arrow-icon ml-auto text-ink-muted' />
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <div style={{ transitionDelay: '0.5s' }} className='mobile-menu-item mt-auto flex flex-col gap-5'>
            <address className='text-button not-italic text-ink-muted'>{business.address[locale]}</address>
            <div className='flex gap-3'>
              <ExternalLink href={`https://wa.me/${business.whatsAppNumber}`} label='WhatsApp' className='social-link'><WhatsAppIcon /></ExternalLink>
              <ExternalLink href={business.facebookUrl} label='Facebook' className='social-link'><FacebookIcon /></ExternalLink>
            </div>
            <AppButton href={to('/#booking')} onClick={closeMenu}>{t.actions.bookShort}</AppButton>
          </div>
        </div>
      </dialog>
    </>
  )
}

export default AppHeader
