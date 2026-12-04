import { useLocation } from 'react-router-dom'

import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AppRoutes from './routes/AppRoutes'
import PageTransition from './components/PageTransition'


function App() {

  const location = useLocation()

  const isMemberRoute =
    location.pathname.startsWith('/member/')


  return (
    <div>

      <PageTransition/>

      {!isMemberRoute && <Navbar />}

      <main>
        <AppRoutes />
      </main>

      {!isMemberRoute && <Footer/>}

    </div>
  )
}


export default App