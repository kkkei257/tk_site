import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import React, { useEffect, useState } from 'react'
import { NAV_ITEMS, NavKey, SOCIAL_LINKS } from '../data/site'
import SocialIcon from './social_icon'
import styles from './layout.module.css'

type Props = {
	selected?: NavKey
	children: React.ReactNode
}

const Layout = ({ selected, children }: Props) => {
	const router = useRouter()
	const [isScrolled, setIsScrolled] = useState(false)
	const [showScrollTop, setShowScrollTop] = useState(false)

	useEffect(() => {
		const onScroll = () => {
			setIsScrolled(window.scrollY > 8)
			setShowScrollTop(window.scrollY > 600)
		}
		onScroll()
		window.addEventListener('scroll', onScroll, { passive: true })
		return () => window.removeEventListener('scroll', onScroll)
	}, [])

	return (
		<>
			<a href='#main' className={styles.skipLink}>本文へ移動</a>

			<header className={`${styles.header} ${isScrolled ? styles.headerScrolled : ''}`}>
				<div className={styles.headerInner}>
					<Link href='/' className={styles.logo}>
						<span className={styles.logoIcon}>
							<Image src='/blog/blog_icon.webp' alt='' width={32} height={32} priority />
						</span>
						<span className={styles.logoText}>Takahisa Kase&apos;s Portfolio</span>
					</Link>
					<nav className={styles.nav} aria-label='グローバルナビゲーション'>
						{NAV_ITEMS.map((item) => (
							<Link
								key={item.key}
								href={item.href}
								className={`${styles.navLink} ${selected === item.key ? styles.navLinkActive : ''}`}
								aria-current={selected === item.key ? 'page' : undefined}
							>
								{item.label}
							</Link>
						))}
					</nav>
				</div>
			</header>

			{/* ページ遷移のたびに key が変わり、本文が軽くフェードインする */}
			<main id='main' key={router.asPath} className={styles.main}>{children}</main>

			<footer className={styles.footer}>
				<div className={styles.footerInner}>
					<div className={styles.contact}>
						<h2 className={styles.contactTitle}>Contact</h2>
						<ul className={styles.contactLinks}>
							{SOCIAL_LINKS.map((link) => (
								<li key={link.label}>
									<a href={link.href} target='_blank' rel='noopener noreferrer' className={styles.contactLink}>
										<SocialIcon link={link} size={18} onDark />
										{link.label}
									</a>
								</li>
							))}
						</ul>
					</div>

					<div className={styles.footerBottom}>
						<nav className={styles.footerNav} aria-label='フッターナビゲーション'>
							<Link href='/'>Top</Link>
							{NAV_ITEMS.map((item) => (
								<Link key={item.key} href={item.href}>{item.label}</Link>
							))}
							<Link href='/privacy_policy'>Privacy policy</Link>
						</nav>
						<p className={styles.copyright}>&copy; 2024 tk-profile</p>
					</div>
				</div>
			</footer>

			<button
				type='button'
				className={`${styles.scrollTop} ${showScrollTop ? styles.scrollTopVisible : ''}`}
				onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
				aria-label='ページの先頭へ戻る'
				tabIndex={showScrollTop ? 0 : -1}
			>
				<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
					<path d='M18 15l-6-6-6 6' />
				</svg>
			</button>
		</>
	)
}

export default Layout
