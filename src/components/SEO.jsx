import { Helmet } from 'react-helmet-async'

function SEO({ title, description, path = '/', image = '/images/hospital-building.jpg' }) {
  const siteName = 'Drashti Care & Cure Hospital'
  const fullTitle = title ? `${title} | ${siteName}` : siteName
  const canonicalUrl = `https://example.com${path}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="robots" content="index,follow" />
    </Helmet>
  )
}

export default SEO
