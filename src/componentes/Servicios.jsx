import React from 'react'

const services = [
    { title: "Manicure clásico", desc: "Corte, lima y esmaltado básico." },
    { title: "Manicure semipermanente", desc: "Aplicación profesional semi-permanente." },
    { title: "Diseños personalizados", desc: "Arte en uñas, pedrería y degradados." },
];

const Servicios = () => {
    return (
        <section id="services" className="py-5 align-items-center justify-content-center"
            style={{
                backgroundImage: "url(/img/borroso2.png)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                
            }}>
            <div className="container">
                <div className='mb-3 text-center'>
                    <h2 className="text-white mb-0 fw-bold ">Servicios</h2>
                    <small className="text-white ">Nuestros servicios más solicitados</small>
                </div>
                <div className="row g-4">

                    <div className="col-12 col-md-4" >
                        <div className="card shadow border h-100 py-2 bg-dark border-1 rounded-4"
                            style={{
                                backgroundImage: "url(/img/asas.png)",
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                            }}>
                            <div className="card-body ">
                                <h5 className="card-title text-white">Asepsia General</h5>
                                <p className="card-text text-white-50">Limado, corte de cutícula y masaje</p>
                                <button className="btn bg-gold text-white" data-bs-toggle="modal" data-bs-target="#bookingModal">Reservar</button>
                            </div>
                        </div>
                    </div>

                    <div className="col-12 col-md-4" >
                        <div className="card shadow border h-100 py-2 bg-dark border-1 rounded-4"
                            style={{
                                backgroundImage: "url(/img/14s.jpeg)",
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                            }}>
                            <div className="card-body ">
                                <h5 className="card-title text-white">Manicure semipermanente</h5>
                                <p className="card-text text-white-50">Aplicación profesional semi-permanente.</p>
                                <button className="btn bg-gold text-white" data-bs-toggle="modal" data-bs-target="#bookingModal">Reservar</button>
                            </div>
                        </div>
                    </div>

                    <div className="col-12 col-md-4" >
                        <div className="card shadow border h-100 py-2 bg-dark border-1 rounded-4"
                            style={{
                                backgroundImage: "url(/img/13s.jpeg)",
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                            }}>
                            <div className="card-body ">
                                <h5 className="card-title text-white">Manicure Sof-Gel</h5>
                                <p className="card-text text-white-50">Aplicación profesional con tecnica Sof-gel.</p>
                                <button className="btn bg-gold text-white" data-bs-toggle="modal" data-bs-target="#bookingModal">Reservar</button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Servicios;