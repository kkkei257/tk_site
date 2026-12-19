import Image from 'next/image'
import Link from 'next/link'
import type { Work } from '../data/works'
import styles from './work_card.module.css'

type Props = {
	work: Work
	priority?: boolean
}

const WorkCard = ({ work, priority = false }: Props) => {
	const techStack = work.techStack?.filter((tech) => tech.trim() !== '') ?? []

	return (
		<Link href={`/work/${work.slug}`} className={styles.card}>
			<div className={styles.thumbnail}>
				<Image
					src={work.thumbnail}
					alt=''
					fill
					sizes='(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw'
					placeholder='blur'
					priority={priority}
					style={{ objectFit: 'cover', objectPosition: 'top' }}
				/>
			</div>
			<p className={styles.meta}>
				{work.period && <time>{work.period}</time>}
				{work.organization && <span className={styles.organization}>{work.organization}</span>}
			</p>
			<h3 className={styles.title}>{work.title}</h3>
			{work.summary && <p className={styles.summary}>{work.summary}</p>}
			{techStack.length > 0 && (
				<ul className={styles.tags} aria-label='使用技術'>
					{techStack.map((tech) => (
						<li key={tech}>{tech}</li>
					))}
				</ul>
			)}
		</Link>
	)
}

export default WorkCard
