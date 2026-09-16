import Header from "./components/Header"
import Hero from "./components/Hero"
import UseCases from "./components/UseCases"
import Products from "./components/Products"
import WhyDaekwang from "./components/WhyDaekwang"
import DeliveryRecord from "./components/DeliveryRecord"
import ContactCTA from "./components/ContactCTA"
import Footer from "./components/Footer"
import Reveal from "./components/Reveal"

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Reveal>
          <UseCases />
        </Reveal>
        <Reveal>
          <Products />
        </Reveal>
        <Reveal>
          <WhyDaekwang />
        </Reveal>
        <Reveal>
          <DeliveryRecord />
        </Reveal>
        <Reveal>
          <ContactCTA />
        </Reveal>
      </main>
      <Footer />
    </div>
  )
}
