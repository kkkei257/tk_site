import React, { useEffect, useRef, useState } from 'react'
import styles from './reveal.module.css'

type Props = {
	children: React.ReactNode
	className?: string
}

/**
 * 画面に入ったときに、中身を左から右へ拭うように表示する。
 * サーバー描画時と JavaScript が動かない環境では最初から表示しておく。
 */
const Reveal = ({ children, className = '' }: Props) => {
	const ref = useRef<HTMLDivElement>(null)
	const [state, setState] = useState<'static' | 'hidden' | 'shown'>('static')

	useEffect(() => {
		const element = ref.current
		if (!element || !('IntersectionObserver' in window)) return
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

		// 読み込み時点ですでに見えている場合は、アニメーションさせずにそのまま表示する
		if (element.getBoundingClientRect().top < window.innerHeight) return

		setState('hidden')
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return
				setState('shown')
				observer.disconnect()
			},
			{ rootMargin: '0px 0px -12% 0px' },
		)
		observer.observe(element)
		return () => observer.disconnect()
	}, [])

	return (
		<div ref={ref} className={`${styles.reveal} ${className}`} data-state={state}>
			{children}
		</div>
	)
}

export default Reveal
