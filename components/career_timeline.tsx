import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { CAREER_MILESTONES } from '../data/site'
import { works } from '../data/works'
import styles from './career_timeline.module.css'

const PERSONAL = '個人開発'
const LANE_COUNT = 3
// 同じレーンに置いた点同士が、これより近い（%）と重なるので次のレーンへずらす
const MIN_GAP = 4

/** 'YYYY/MM' または 'YYYY/MM - YYYY/MM' の開始月を、小数の年に変換する */
const toYear = (period: string) => {
	const [year, month = '1'] = period.split('-')[0].trim().split('/')
	return Number(year) + (Number(month) - 1) / 12
}

const points = works
	.filter((work) => work.period)
	.map((work) => ({ work, year: toYear(work.period) }))
	.sort((a, b) => a.year - b.year)

const allYears = [...points.map((p) => p.year), ...CAREER_MILESTONES.map((m) => toYear(m.period))]
const startYear = Math.floor(Math.min(...allYears))
// 最後の実績の翌年まで目盛りを描き、右端に少し余白を残す
const endYear = Math.floor(Math.max(...allYears)) + 2
const years = Array.from({ length: endYear - startYear }, (_, i) => startYear + i)

const toPercent = (year: number) => ((year - startYear) / (endYear - startYear)) * 100

const plotted = (() => {
	const laneEnds: number[] = Array(LANE_COUNT).fill(-Infinity)
	return points.map(({ work, year }, order) => {
		const x = toPercent(year)
		let lane = laneEnds.findIndex((end) => x - end >= MIN_GAP)
		if (lane === -1) lane = LANE_COUNT - 1
		laneEnds[lane] = x
		return { work, x, lane, order }
	})
})()

const latestSlug = points[points.length - 1]?.work.slug

// 端の点はツールチップがはみ出さないよう、寄せる向きを変える
const alignClass = (x: number) => (x > 70 ? styles.alignEnd : x < 15 ? styles.alignStart : '')

const CareerTimeline = () => (
	<figure className={styles.timeline}>
		<figcaption className={styles.legend}>
			<span className={styles.legendItem}>
				<span className={`${styles.legendMark} ${styles.company}`} aria-hidden='true' />
				業務での開発
			</span>
			<span className={styles.legendItem}>
				<span className={`${styles.legendMark} ${styles.personal}`} aria-hidden='true' />
				個人開発
			</span>
		</figcaption>

		<div className={styles.chart}>
			<div className={styles.plot}>
				{plotted.map(({ work, x, lane, order }) => (
					<Link
						key={work.slug}
						href={`/work/${work.slug}`}
						className={[
							styles.point,
							work.organization === PERSONAL ? styles.personal : styles.company,
							work.slug === latestSlug ? styles.latest : '',
							alignClass(x),
						].join(' ')}
						style={{ '--x': `${x}%`, '--lane': lane, '--order': order } as React.CSSProperties}
						aria-label={`${work.period} ${work.title}`}
					>
						<span className={styles.stem} aria-hidden='true' />
						<span className={styles.dot} aria-hidden='true' />
						<span className={styles.tooltip} aria-hidden='true'>
							<span className={styles.tooltipPeriod}>{work.period}{work.organization ? `　${work.organization}` : ''}</span>
							<span className={styles.tooltipTitle}>{work.title}</span>
						</span>
					</Link>
				))}
			</div>

			<div className={styles.axis} aria-hidden='true'>
				<span className={styles.axisLine} />
				{/* サイトのアイコンのハリネズミが、軸と一緒に「今」まで歩いてくる */}
				<span className={styles.walker}>
					<Image src='/blog/blog_icon.webp' alt='' width={30} height={30} />
				</span>
				{CAREER_MILESTONES.map((milestone) => (
					<span key={milestone.period} className={styles.milestone} style={{ '--x': `${toPercent(toYear(milestone.period))}%` } as React.CSSProperties}>
						<span className={styles.milestoneLabel}>{milestone.label}</span>
						<span className={styles.milestoneShortLabel}>{milestone.shortLabel}</span>
					</span>
				))}
				{years.map((year, i) => (
					<span key={year} className={`${styles.year} ${i % 2 === 1 ? styles.yearMinor : ''}`} style={{ '--x': `${toPercent(year)}%`, '--order': i } as React.CSSProperties}>
						{year}
					</span>
				))}
			</div>
		</div>
	</figure>
)

export default CareerTimeline
