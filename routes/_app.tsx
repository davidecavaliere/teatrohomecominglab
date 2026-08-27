import type { PageProps } from 'fresh'

export default function App({ Component }: PageProps) {
  return (
    <html lang='it'>
      <head>
        <meta charset='utf-8' />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <link rel='icon' href='/favicon.png' type='image/png' />

        <title>Teatro Homecoming Lab | Scuola di teatro a Partinico e Cinisi</title>
        <meta
          name='description'
          content='Teatro Homecoming Lab: scuola di teatro con sedi a Partinico e Cinisi. Laboratori Teatro Kids, Teatro Teen e adulti, dai 3 ai 70 anni.'
        />
        <meta name='author' content='Teatro Homecoming Lab' />
        <meta property='og:type' content='website' />
        <meta
          property='og:title'
          content='Teatro Homecoming Lab | Scuola di teatro a Partinico e Cinisi'
        />
        <meta
          property='og:description'
          content='Teatro Homecoming Lab: scuola di teatro con sedi a Partinico e Cinisi. Laboratori Teatro Kids, Teatro Teen e adulti, dai 3 ai 70 anni.'
        />
        <meta name='twitter:card' content='summary_large_image' />

        <link rel='preload' as='image' href='/images/hero-stage-CTG4be-j.jpg' />
        <link rel='preload' as='image' href='/images/logo-th.png' />
        <link rel='preconnect' href='https://fonts.googleapis.com' />
        <link rel='preconnect' href='https://fonts.gstatic.com' crossorigin='anonymous' />
        <link
          rel='stylesheet'
          href='https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;1,500&family=Inter:wght@300;400;500;600&display=swap'
        />
      </head>
      <body>
        <Component />
      </body>
    </html>
  )
}
