import React from 'react'

const Navbar = () => {
    return (
        <nav className="p-2 navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: '#000', height:'10vh'}}>
            <div className="container">
                <a className="navbar-brand fw-bold text-gold" href="#"><img className='rounded-2' style={{width:'2.5em'}} src="/src/assets/img/5.png" alt="logotipo empresa" /></a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navMenu">
                    <ul className="navbar-nav ms-auto align-items-lg-center">
                        <li className="nav-item"><a className="nav-link text-light" href="#services">Servicios</a></li>
                        <li className="nav-item"><a className="nav-link text-light" href="#portfolio">Portafolio</a></li>
                        <li className="nav-item"><a className="nav-link text-light" href="#contact">Contacto</a></li>
                        <li className="nav-item ms-2">
                            <button className="btn btn-outline-warning" data-bs-toggle="modal" data-bs-target="#bookingModal">Reservar</button>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default Navbar;