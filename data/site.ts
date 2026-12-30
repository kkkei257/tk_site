export const SITE_URL = 'https://tk-profile.netlify.app'
export const SITE_NAME = 'Kase Takahisa'
export const SITE_DESCRIPTION = '加瀬貴久のプロフィール'
export const SITE_IMAGE_URL = `${SITE_URL}/blog/blog_icon.webp`
export const TWITTER_ID = '@sw_ts_k'
export const GA_ID = 'G-GTR2P2G0LD'

export const NAV_ITEMS = [
	{ href: '/about', label: 'About', key: 'about' },
	{ href: '/work', label: 'Work', key: 'work' },
	{ href: '/event', label: 'Event', key: 'event' },
] as const

export type NavKey = (typeof NAV_ITEMS)[number]['key']

export type SocialLink = {
	href: string
	label: string
	icon: string
	/** ダークモード用のアイコン（色が背景に埋もれるものだけ指定する） */
	iconDark?: string
}

export const SOCIAL_LINKS: SocialLink[] = [
	{ href: 'https://www.wantedly.com/id/takahisa_kase', label: 'Wantedly', icon: '/sns/Wantedly_Mark_LightBG.webp', iconDark: '/sns/Wantedly_Mark_DarkBG.webp' },
	{ href: 'https://www.linkedin.com/in/%E8%B2%B4%E4%B9%85-%E5%8A%A0%E7%80%AC-2b1302175/', label: 'LinkedIn', icon: '/sns/LI-In-Bug.webp' },
	{ href: 'https://github.com/kkkei257', label: 'GitHub', icon: '/sns/github-mark.webp', iconDark: '/sns/github-mark-white.webp' },
	{ href: 'https://qiita.com/kkkei257', label: 'Qiita', icon: '/sns/qiitan_w_trans.webp' },
	{ href: 'https://zenn.dev/kkkei257', label: 'Zenn', icon: '/sns/zenn-logo.webp' },
]

export const PAPER_URL =
	'https://uec.repo.nii.ac.jp/?action=pages_view_main&active_action=repository_view_main_item_detail&item_id=9936&item_no=1&page_id=13&block_id=21'

/** トップページの年表に、開発実績と並べて表示する出来事 */
export const CAREER_MILESTONES = [
	{ period: '2021/04', label: 'Web系企業に入社', shortLabel: '入社' },
]

/** 経験したことのある技術・言語 */
export const SKILLS = ['PHP', 'Elasticsearch', 'Next.js', 'Vue.js', 'Terraform', 'Python']
