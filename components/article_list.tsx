import { articles } from '../data/articles'
import styles from './article_list.module.css'

/** 執筆した記事の一覧（外部サイトへのリンク） */
const ArticleList = () => (
	<ul className={styles.articles}>
		{articles.map((article) => (
			<li key={article.url}>
				<a href={article.url} target='_blank' rel='noopener noreferrer' className={styles.article}>
					<span className={styles.articleHost}>{new URL(article.url).hostname}</span>
					<span className={styles.articleTitle}>{article.title}</span>
					<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
						<path d='M7 17L17 7M7 7h10v10' />
					</svg>
				</a>
			</li>
		))}
	</ul>
)

export default ArticleList
