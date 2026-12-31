import site from '../config/siteConfig'
export const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
export const productUrl = (p) => `${location.origin}/produit/${p.slug}`
