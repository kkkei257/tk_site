import ArticleList from '../../components/article_list'
import Layout from '../../components/layout'
import PageHeader from '../../components/page_header'
import Seo from '../../components/seo'
import WorkCard from '../../components/work_card'
import { works } from '../../data/works'
import common from '../../styles/common.module.css'
import styles from '../../styles/work.module.css'

// 実績を年ごとにまとめる（data/works.ts は新しい順に並んでいる前提）。期間のない実績は year が空になり、年の見出しを出さない
const worksByYear = works.reduce<{ year: string; items: typeof works }[]>((groups, work) => {
	const year = work.period.slice(0, 4)
	const last = groups[groups.length - 1]
	if (last?.year === year) last.items.push(work)
	else groups.push({ year, items: [work] })
	return groups
}, [])

export default function WorkList() {
	return (
		<>
			<Seo
				title='Takahisa Kase -WORK-'
				description='加瀬貴久のプロフィール：プログラミングによる制作物を載せたページ。'
				path='/work'
			/>
			<Layout selected='work'>
				<PageHeader title='Work' subtitle='開発実績・記事' description='これまでに携わった開発と、執筆した記事をまとめています。' />

				<section className={common.rail} aria-labelledby='projects-title'>
					<div className={common.railHead}>
						<h2 id='projects-title' className={common.railTitle}>開発実績</h2>
						<p className={common.railText}>
							業務での機能開発と、学生時代の個人開発です（{works.length}件）。各実績の担当範囲や工夫した点は詳細ページにまとめています。
						</p>
					</div>

					<div className={styles.years}>
						{worksByYear.map((group, groupIndex) => (
							<section key={group.year || 'undated'} className={styles.year} aria-label={group.year ? `${group.year}年` : undefined}>
								{group.year && <p className={styles.yearLabel} aria-hidden='true'>{group.year}</p>}
								<ul className={styles.grid}>
									{group.items.map((work, i) => (
										<li key={work.slug}>
											<WorkCard work={work} priority={groupIndex === 0 && i < 2} />
										</li>
									))}
								</ul>
							</section>
						))}
					</div>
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
