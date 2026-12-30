import Layout from '../components/layout'
import PageHeader from '../components/page_header'
import Seo from '../components/seo'
import styles from '../styles/privacy_policy.module.css'

export default function PrivacyPolicy() {
	return (
		<>
			<Seo
				title='Takahisa Kase -PRIVACY POLICY-'
				description='tkのプロフィール：プライバシーポリシーページ。'
				path='/privacy_policy'
			/>
			<Layout>
				<PageHeader title='Privacy policy' subtitle='プライバシーポリシー' />
				<article className={styles.article}>
					<section className={styles.section}>
						<h2>個人情報の利用目的</h2>
						<p>
							加瀬のプロフィールページ(以下当サイト)では、利用者様の同意のもと、以下に掲げる利用目的を達成するために必要な範囲内で、
							利用者様のお名前、メールアドレスその他の個人情報を取得することがあります。
						</p>
						<p>
							当サイトでは、適正且つ公正な手段を用いて個人情報を取得し、利用者様の同意なく下記利用目的の範囲を超えて利用することはございません。
						</p>
						<ul>
							<li>お問い合わせに対応するため</li>
						</ul>
					</section>
					<section className={styles.section}>
						<h2>個人情報の第三者への開示</h2>
						<p>
							当サイトでは、個人情報は適切に管理し、以下に該当する場合を除いて第三者に開示することはありません。
						</p>
						<ul>
							<li>本人のご了解がある場合</li>
							<li>法令等への協力のため、開示が必要となる場合</li>
						</ul>
					</section>
					<section className={styles.section}>
						<h2>個人情報の開示、訂正、追加、削除、利用停止</h2>
						<p>
							ご本人からの個人データの開示、訂正、追加、削除、利用停止のご希望の場合には、ご本人であることを確認させていただいた上、速やかに対応させていただきます。
						</p>
					</section>
					<section className={styles.section}>
						<h2>アクセス解析ツールについて</h2>
						<p>
							当サイトでは、Googleによるアクセス解析ツール「Googleアナリティクス」を利用しています。
						</p>
						<p>
							Googleアナリティクスはトラフィックデータの収集のためにCookieを使用しています。このトラフィックデータは匿名で収集されており、
							個人を特定するものではありません。
						</p>
						<p>
							この機能はCookieを無効にすることで収集を拒否することが出来ますので、お使いのブラウザの設定をご確認ください。
							この規約に関して、詳しくは こちら または こちら をクリックしてください。
						</p>
					</section>
					<section className={styles.section}>
						<h2>当サイトへのコメントについて</h2>
						<p>
							当サイトでは、スパム・荒らしへの対応として、コメントの際に使用されたIPアドレスを記録しています。
						</p>
						<p>
							これはブログの標準機能としてサポートされている機能で、スパム・荒らしへの対応以外にこのIPアドレスを使用することはありません。
							また、メールアドレスとURLの入力に関しては、任意となっております。
						</p>
						<p>
							全てのコメントは管理人が事前にその内容を確認し、承認した上での対応となりますことをあらかじめご了承下さい。
							加えて、次の各号に掲げる内容を含むコメントは管理人の裁量によって承認せず、削除する事があります。
						</p>
						<ul>
							<li>特定の自然人または法人を誹謗し、中傷するもの。</li>
							<li>極度にわいせつな内容を含むもの。</li>
							<li>禁制品の取引に関するものや、他者を害する行為の依頼など、法律によって禁止されている物品、行為の依頼や斡旋などに関するもの。</li>
							<li>その他、公序良俗に反し、または管理人によって承認すべきでないと認められるもの。</li>
						</ul>
					</section>
					<section className={styles.section}>
						<h2>免責事項</h2>
						<p>
							当サイトからリンクやバナーなどによって他のサイトに移動された場合、移動先サイトで提供される情報、サービス等について一切の責任を負いません。
						</p>
						<p>
							当サイトのコンテンツ・情報につきまして、可能な限り正確な情報を掲載するよう努めておりますが、誤情報が入り込んだり、情報が古くなっていることもございます。
						</p>
						<p>
							当サイトに掲載された内容によって生じた損害等の一切の責任を負いかねますのでご了承ください。
						</p>
					</section>
					<section className={styles.section}>
						<h2>著作権について</h2>
						<p>
							当サイトに掲載されている情報についての著作権は、放棄しておりません。
						</p>
						<p>
							当サイトのコンテンツからの引用に関しては、「引用元の明示」によって、無償で引用いただけます。ただし、当サイト上のすべての文章と画像・イラストなどの無断転載は、一切禁止します。
						</p>
					</section>
					<section className={styles.section}>
						<h2>プライバシーポリシーの変更について</h2>
						<p>
							当サイトは、個人情報に関して適用される日本の法令を遵守するとともに、本ポリシーの内容を適宜見直しその改善に努めます。
						</p>
						<p>
							修正された最新のプライバシーポリシーは常に本ページにて開示されます。
						</p>
					</section>
					<p className={styles.enactmentDate}>制定日：2023年02月14日</p>
				</article>
			</Layout>
		</>
	)
}
