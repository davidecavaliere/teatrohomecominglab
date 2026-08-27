import Gallery from '../components/Gallery.tsx'
import Hero from '../components/Hero.tsx'
import HonoraryMembers from '../components/HonoraryMembers.tsx'
import Labs from '../components/Labs.tsx'
import { LightboxProvider } from '../components/Lightbox.tsx'
import Music from '../components/Music.tsx'
import PixelDiSeppia from '../components/PixelDiSeppia.tsx'
import SiteFooter from '../components/SiteFooter.tsx'
import Staff from '../components/Staff.tsx'
import TopBar from '../components/TopBar.tsx'
import Venues from '../components/Venues.tsx'
import Vision from '../components/Vision.tsx'
import Vitrano from '../components/Vitrano.tsx'
import {
  cavalleriaPhotos,
  cinisiPhotos,
  cocoPhotos,
  hookPhotos,
  showmanPhotos,
} from '../data/site.ts'

export default function App() {
  return (
    <LightboxProvider>
      <div id='top' className='min-h-screen bg-background text-foreground'>
        <TopBar />
        <Hero />
        <Vision />
        <Labs />
        <HonoraryMembers />
        <PixelDiSeppia />
        <Gallery
          id='coco'
          title='COCO — 2026'
          meta='Le immagini dello spettacolo'
          photos={cocoPhotos}
        />
        <Gallery
          id='showman'
          title='The Greatest Showman — 2025'
          meta='Le immagini dello spettacolo'
          photos={showmanPhotos}
        />
        <Gallery
          id='cavalleria'
          title='Cavalleria Rusticana — 2024'
          meta='Le immagini dello spettacolo'
          photos={cavalleriaPhotos}
        />
        <Vitrano />
        <Gallery
          id='hook'
          title='Hook — 2026'
          meta='Le immagini dello spettacolo'
          photos={hookPhotos}
          borderTop
        />
        <Gallery
          id='cinisi-azione'
          title='La Sede di Cinisi in Azione — 2026'
          meta='Foto degli spettacoli'
          intro='Corso Umberto 202/A: prove, saggi e spettacoli di fine anno. Un anno di lavoro raccontato dai nostri allievi e dai loro applausi.'
          photos={cinisiPhotos}
          borderTop
        />
        <Music />
        <Venues />
        <Staff />
        <SiteFooter />
      </div>
    </LightboxProvider>
  )
}
