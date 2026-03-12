import Hero from '../components/home/Hero'
import FeaturedDishes from '../components/home/FeaturedDishes'
import AboutPreview from '../components/home/AboutPreview'
import MenuPreview from '../components/home/MenuPreview'
import GalleryPreview from '../components/home/GalleryPreview'
import ReservationCTA from '../components/home/ReservationCTA'
import ContactPreview from '../components/home/ContactPreview'

export default function Home() {
  return (
    <main>
      <Hero />
      <FeaturedDishes />
      <AboutPreview />
      <MenuPreview />
      <GalleryPreview />
      <ReservationCTA />
      <ContactPreview />
    </main>
  )
}
