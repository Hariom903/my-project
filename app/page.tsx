import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Services } from './components/Services'
import { Feedback } from './components/Feedback'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { JSX } from 'react'


export default function Page(): JSX.Element {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Feedback />
      <Contact />
      <Footer />
    </>
  )
}


