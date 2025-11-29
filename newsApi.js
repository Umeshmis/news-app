import articles from '../data/articles'

// Simulate async fetch from a local source
export async function getAllArticles() {
  try {
    // return a shallow-copy sorted by date desc
    const sorted = [...articles].sort((a, b) => new Date(b.date) - new Date(a.date))
    return sorted
  } catch (err) {
    throw new Error('Failed to load articles')
  }
}

export async function getArticleBySlug(slug) {
  try {
    return articles.find((a) => a.slug === slug) || null
  } catch (err) {
    throw new Error('Failed to load article')
  }
}

export async function getTopStories(limit = 6) {
  const all = await getAllArticles()
  return all.slice(0, limit)
}

export async function getTrending(limit = 5) {
  const all = await getAllArticles()
  // Simple trending: most recent
  return all.slice(0, limit)
}
