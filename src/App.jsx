import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SocialProofBar from './components/SocialProofBar'
import BookExposes from './components/BookExposes'
import BookDescription from './components/BookDescription'
import AboutAuthor from './components/AboutAuthor'
import Reviews from './components/Reviews'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SocialProofBar />
        <BookExposes />
        <BookDescription />
        <AboutAuthor />
        <Reviews />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}

export default App
