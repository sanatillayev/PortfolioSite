import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Bilol Sanatillaev — iOS Engineer',
    short_name: 'Bilol S.',
    description:
      'Portfolio of Bilol Sanatillaev, iOS Engineer specializing in Swift, SwiftUI, and UIKit. 20+ shipped apps across fintech, healthtech, crypto, and logistics.',
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#000000',
    icons: [
      { src: '/icon', sizes: '64x64', type: 'image/png' },
      { src: '/apple-icon', sizes: '180x180', type: 'image/png' },
    ],
  }
}
