import Head from 'next/head'

interface MetaProps {
  title?: string
  description?: string
  image?: string
}

export const Meta = ({
  title = "Probe Salone | Sierra Leone's Next Generation",
  description = "A premium storytelling platform for the leaders and innovators shaping Sierra Leone's future.",
  image = "/og-image.jpg"
}: MetaProps) => {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </>
  )
}
