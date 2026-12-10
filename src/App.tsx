import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { SmoothScroll } from './components/layout/SmoothScroll'
import { Experience } from './sections/Experience'
import { Gallery } from './sections/Gallery'
import { Hero } from './sections/Hero'
import { Location } from './sections/Location'
import { Reserve } from './sections/Reserve'
import { Story } from './sections/Story'
import { Suites } from './sections/Suites'
import { Voices } from './sections/Voices'

export default function App() {
  return (
    <SmoothScroll>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-3 focus:text-[0.62rem] focus:font-semibold focus:uppercase focus:tracking-[0.18em] focus:text-navy-deep"
      >
        Skip to content
      </a>

      <Header />

      <main id="main">
        <Hero />
        <Story />
        <Suites />
        <Experience />
        <Voices />
        <Gallery />
        <Location />
        <Reserve />
      </main>

      <Footer />
    </SmoothScroll>
  )
}
