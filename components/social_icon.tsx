import Image from 'next/image'
import type { SocialLink } from '../data/site'
import styles from './social_icon.module.css'

type Props = {
	link: SocialLink
	size?: number
	/** 常に暗い背景の上に置く場合は true（ダークモード用のアイコンを使う） */
	onDark?: boolean
}

/** ライト・ダークモードで出し分けるサービスのアイコン */
const SocialIcon = ({ link, size = 20, onDark = false }: Props) => {
	const sizes = `${size * 2}px`

	return (
		<span className={styles.icon} style={{ width: size, height: size }} aria-hidden='true'>
			{onDark || !link.iconDark ? (
				<Image src={onDark && link.iconDark ? link.iconDark : link.icon} alt='' fill sizes={sizes} />
			) : (
				<>
					<Image src={link.icon} alt='' fill sizes={sizes} className={styles.lightOnly} />
					<Image src={link.iconDark} alt='' fill sizes={sizes} className={styles.darkOnly} />
				</>
			)}
		</span>
	)
}

export default SocialIcon
