import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AppRoutes from './routes/AppRoutes'
import PageTransition from './components/PageTransition'

function App() {
  return (
    <div>
      <PageTransition/>
      <Navbar />

      <main>
        <AppRoutes />
      </main>

      <Footer/>
    </div>
  )
}

export default App;