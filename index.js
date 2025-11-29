import Layout from '../components/Layout'
import HeroArticle from '../components/HeroArticle'
import ArticleCard from '../components/ArticleCard'
import { getAllArticles, getTopStories, getTrending } from '../lib/newsApi'
import Head from 'next/head'

export default function Home({ hero, topStories, trending, error }) {
  if (error) {
    return (
      <Layout title="News - Error">
        <div className="container">
          <h2>Unable to load articles</h2>
          <p>{error}</p>
        </div>
      </Layout>
    )
  }

  if (!hero) {
    return (
      <Layout title="No Content">
        <div className="container">
          <h2>No articles available</h2>
        </div>
      </Layout>
    )
  }

  return (
    <Layout title="LiveHindustan Clone - Home" description="Latest news and top stories">
      <Head>
        <meta name="keywords" content="news, india, livehindustan clone" />
      </Head>

      <section className="home-grid">
        <div className="main-col">
          <HeroArticle article={hero} />

          <div className="top-stories">
            <h2>Top Stories</h2>
            <div className="cards-grid">
              {topStories.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </div>
        </div>

        <aside className="sidebar">
          <div className="trending">
            <h3>Trending</h3>
            <ul>
              {trending.map((t) => (
                <li key={t.slug}>
                  <a href={`/news/${t.slug}`}>{t.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="newsletter">
            <h3>Newsletter</h3>
            <p>Get top stories delivered to your inbox.</p>
            <form onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Your email" />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </aside>
      </section>
    </Layout>
  )
}

export async function getStaticProps() {
  try {
    const all = await getAllArticles()
    if (!all || all.length === 0) {
      return { props: { error: 'No articles found' }, revalidate: 60 }
    }

    const hero = all.find((a) => a.isHero) || all[0]
    const topStories = await getTopStories(6)
    const trending = await getTrending(5)

    return {
      props: { hero, topStories, trending },
      revalidate: 60
    }
  } catch (err) {
    return { props: { error: err.message || 'Failed to fetch' }, revalidate: 60 }
  }
}
