import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Hero from './componentes/Hero.jsx'
import Navbar from './componentes/Navbar.jsx'
import Servicios from './componentes/Servicios.jsx'
import Portafolio from './componentes/Portafolio.jsx'
import BookingModal from './componentes/BookingModal.jsx'
import Contacto from './componentes/Contacto.jsx'
import Footer from './componentes/Footer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <>
      {/* <Navbar /> */}
        <Hero />
        <Servicios />
        <Portafolio />
        {/* <Contacto/> */}
        <Footer/>
        <BookingModal/>
      {/* Botón flotante para reservar */}
      {/* <button
        className="btn btn-primary rounded-circle btn-ghost position-fixed"
        style={{ right: 10, bottom: 10, width: 56, height: 56 }}
        data-bs-toggle="modal"
        data-bs-target="#bookingModal"
      >
        📅
      </button> */}
    </>

  </StrictMode>,
)
