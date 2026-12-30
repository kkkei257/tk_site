import Image from 'next/image'
import Link from 'next/link'
import ArticleList from '../components/article_list'
import CareerTimeline from '../components/career_timeline'
import Layout from '../components/layout'
import Reveal from '../components/reveal'
import Seo from '../components/seo'
import { PAPER_URL, SKILLS } from '../data/site'
import { works } from '../data/works'
import common from '../styles/common.module.css'
import styles from '../styles/index.module.css'

// トップでは業務での開発実績を大きく見せ、個人開発は一覧ページに任せる
const featuredWorks = works.filter((work) => work.organization !== '個人開発').slice(0, 4)

const ExternalIcon = () => (
	<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
		<path d='M7 17L17 7M7 7h10v10' />
	</svg>
)

export default function Home() {
	return (
		<>
			<Seo
				title='Kase Takahisa（加瀬貴久）-TOP-'
				description='Webエンジニア 加瀬貴久のプロフィールサイト。これまでの開発実績や執筆した記事をまとめています。'
				path='/'
			/>
			<Layout>
				<section className={styles.hero} aria-labelledby='hero-title'>
					<div className={styles.heroGrid}>
						<div className={styles.intro}>
							<h1 id='hero-title' className={styles.name}>
								<span className={styles.nameLine}><span>Profile</span></span>
								<span className={`${styles.nameLine} ${styles.nameRoman}`}><span lang='en'>Takahisa Kase</span></span>
							</h1>
							<p className={styles.statement}>
								Webサービスのバックエンドを中心に、要件定義から実装・リリース、SEOまでを担当するWebエンジニアです。
							</p>
							<p className={styles.lead}>
								2021年からHR領域のWeb系企業で、クチコミの検索・シェア機能などの開発に携わってきました。大学院では、SNS上のデマの拡散について研究していました。
							</p>
							<div className={styles.actions}>
								<Link href='/work' className={styles.buttonPrimary}>開発実績を見る</Link>
								<Link href='/about' className={styles.buttonSecondary}>プロフィールを見る</Link>
							</div>
						</div>

						<dl className={styles.facts}>
							<div>
								<dt>職種</dt>
								<dd>Webエンジニア（バックエンド中心）</dd>
							</div>
							<div>
								<dt>実務経験</dt>
								<dd>2021年4月〜</dd>
							</div>
							<div>
								<dt>主な技術</dt>
								<dd>
									<ul className={styles.skills}>
										{SKILLS.map((skill) => (
											<li key={skill}>{skill}</li>
										))}
									</ul>
								</dd>
							</div>
							<div>
								<dt>研究</dt>
								<dd>
									SNS上のデマの拡散（大学院）
									<a href={PAPER_URL} target='_blank' rel='noopener noreferrer' className={styles.inlineLink}>
										論文を読む
										<ExternalIcon />
									</a>
								</dd>
							</div>
						</dl>
					</div>

					<div className={styles.timeline}>
						<h2 className={styles.timelineTitle}>これまでの開発</h2>
						<CareerTimeline />
					</div>
				</section>

				<section className={common.rail} aria-labelledby='works-title'>
					<div className={common.railHead}>
						<h2 id='works-title' className={common.railTitle}>主な開発実績</h2>
						<p className={common.railText}>業務で担当した機能開発です。担当範囲や工夫した点は各ページにまとめています。</p>
						<Link href='/work' className={common.railLink}>すべての実績（{works.length}件）</Link>
					</div>

					<ol className={styles.works}>
						{featuredWorks.map((work) => (
							<li key={work.slug}>
								<Link href={`/work/${work.slug}`} className={styles.work}>
									<Reveal className={styles.workImage}>
										<Image
											src={work.thumbnail}
											alt=''
											fill
											sizes='(min-width: 1024px) 420px, 100vw'
											placeholder='blur'
											style={{ objectFit: 'cover', objectPosition: 'top' }}
										/>
									</Reveal>
									<div className={styles.workBody}>
										<p className={styles.workMeta}>
											{work.period && <time>{work.period}</time>}
											{work.organization && <span>{work.organization}</span>}
										</p>
										<h3 className={styles.workTitle}>{work.title}</h3>
										{work.summary && <p className={styles.workSummary}>{work.summary}</p>}
										{work.role && <p className={styles.workRole}>担当：{work.role}</p>}
									</div>
								</Link>
							</li>
						))}
					</ol>
				</section>

				<section className={common.rail} aria-labelledby='articles-title'>
					<div className={common.railHead}>
						<h2 id='articles-title' className={common.railTitle}>執筆した記事</h2>
						<p className={common.railText}>会社の技術ブログと Qiita に書いた記事です。</p>
					</div>

					<ArticleList />
				</section>
			</Layout>
		</>
	)
}
