import React from 'react'
import styles from './page_header.module.css'

type Props = {
	/** ページ名（英語）。大きく表示する */
	title: string
	/** ページ名（日本語） */
	subtitle: string
	description?: React.ReactNode
}

const PageHeader = ({ title, subtitle, description }: Props) => (
	<header className={styles.pageHeader}>
		<h1 className={styles.title}>
			<span className={styles.titleEn} lang='en'><span>{title}</span></span>
			<span className={styles.titleJa}>{subtitle}</span>
		</h1>
		{description && <p className={styles.description}>{description}</p>}
	</header>
)

export default PageHeader
