import Image from 'next/image'
import Layout from '../components/layout'
import PageHeader from '../components/page_header'
import Seo from '../components/seo'
import SocialIcon from '../components/social_icon'
import { PAPER_URL, SKILLS, SOCIAL_LINKS } from '../data/site'
import common from '../styles/common.module.css'
import styles from '../styles/about.module.css'

const links = [
	...SOCIAL_LINKS,
	{ href: PAPER_URL, label: '論文', icon: '/images/paper.webp' },
]

type Profile = {
	label: string
	/** 1 行の文章で表示する */
	value?: string
	/** 箇条書きで表示する */
	items?: string[]
	/** 箇条書きの後に添える一言 */
	note?: string
}

const profiles: Profile[] = [
	{ label: '経験したことのある技術・言語', value: `${SKILLS.join(' / ')} など` },
	{
		label: 'これまでに対応した内容の一例',
		items: [
			'クチコミ要約機能の実装（バックエンド）',
			'OpenSearchの導入によるログ管理の仕組みの構築（インフラ）',
			'ステージング環境の構築（インフラ）',
			'生成AI回答画面の実装（フロント）',
			'Webサイトの自然検索流入のモニタリング（SEO）',
		],
		note: 'など',
	},
	{ label: '趣味', value: 'ブログ / イラスト / ギター / 旅行 / オフ会主催 など' },
	{ label: '好きなこと', value: 'カフェ巡り / 映画館で映画を観る / 気ままに出歩いたり写真を撮ったり' },
	{ label: '好きな飲み物', value: 'カフェラテ、ホットチョコレート' },
]

export default function About() {
	return (
		<>
			<Seo
				title='Takahisa Kase -ABOUT-'
				description='加瀬貴久のプロフィール：自己紹介。趣味などを書いています。'
				path='/about'
			/>
			<Layout selected='about'>
				<PageHeader title='About' subtitle='プロフィール' description='経歴や趣味などを書いています。' />

				<section className={common.rail} aria-labelledby='intro-title'>
					<div className={common.railHead}>
						<h2 id='intro-title' className={common.railTitle}>自己紹介</h2>
					</div>
					<div className={styles.intro}>
						<div className={styles.avatar}>
							<Image src='/blog/blog_icon.webp' alt='プロフィール画像（ハリネズミのイラスト）' width={160} height={160} priority />
						</div>
						<div className={styles.introText}>
							<p className={styles.introName}>
								加瀬 貴久<span lang='en'>Takahisa Kase</span>
							</p>
							<p>2021年4月からHR領域のWeb系企業でWeb開発エンジニアをしています。仕事では主に自社Webサービスのバックエンドの開発に従事しています。</p>
							<p>大学院ではSNS関連の研究（デマの拡散問題に関するテーマ）をしていました。</p>
						</div>
					</div>
				</section>

				<section className={common.rail} aria-labelledby='profile-title'>
					<div className={common.railHead}>
						<h2 id='profile-title' className={common.railTitle}>趣味など</h2>
					</div>
					<dl className={styles.profileList}>
						{profiles.map((profile) => (
							<div key={profile.label} className={styles.profileRow}>
								<dt>{profile.label}</dt>
								<dd>
									{profile.items ? (
										<>
											<ul className={styles.profileBullets}>
												{profile.items.map((item) => (
													<li key={item}>{item}</li>
												))}
											</ul>
											{profile.note && <p className={styles.profileNote}>{profile.note}</p>}
										</>
									) : (
										profile.value
									)}
								</dd>
							</div>
						))}
					</dl>
				</section>

				<section className={common.rail} aria-labelledby='links-title'>
					<div className={common.railHead}>
						<h2 id='links-title' className={common.railTitle}>リンク</h2>
					</div>
					<ul className={styles.links}>
						{links.map((link) => (
							<li key={link.label}>
								<a href={link.href} target='_blank' rel='noopener noreferrer' className={styles.link}>
									<SocialIcon link={link} size={24} />
									<span className={styles.linkLabel}>{link.label}</span>
									<svg className={styles.linkArrow} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
										<path d='M7 17L17 7M7 7h10v10' />
									</svg>
								</a>
							</li>
						))}
					</ul>
				</section>
			</Layout>
		</>
	)
}
