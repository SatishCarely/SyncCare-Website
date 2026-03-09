import Nav      from '@/components/Nav'
import Hero     from '@/components/Hero'
import Stats    from '@/components/Stats'
import Products from '@/components/products'
import Mission  from '@/components/Mission'
import Waitlist from '@/components/Waitlist'
import Footer   from '@/components/Footer'

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Products />
        <Mission />
        <Waitlist />
      </main>
      <Footer />
    </>
  )
}