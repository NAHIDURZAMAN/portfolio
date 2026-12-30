import { useEffect } from 'react'

const SITE = 'https://portfolio-beta-five-46.vercel.app'

export function useMeta(title, description, { path = '/', noindex = false } = {}) {
  useEffect(() => {
    document.title = title
    const set = (selector, attr, value) => document.querySelector(selector)?.setAttribute(attr, value)
    set('meta[name="description"]', 'content', description)
    set('meta[property="og:title"]', 'content', title)
    set('meta[property="og:description"]', 'content', description)
    set('meta[property="og:url"]', 'content', SITE + path)
    set('link[rel="canonical"]', 'href', SITE + path)
    set('meta[name="robots"]', 'content', noindex ? 'noindex' : 'index,follow')
  }, [title, description, path, noindex])
}
