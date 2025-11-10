import React from 'react'

const services = [
    { title: "Manicure clásico", desc: "Corte, lima y esmaltado básico." },
    { title: "Manicure semipermanente", desc: "Aplicación profesional semi-permanente." },
    { title: "Diseños personalizados", desc: "Arte en uñas, pedrería y degradados." },
];

const Servicios = () => {
    return (
        <section id="services" className="py-5">
            <div className="container">
                <h2 className="text-gold mb-4">Servicios</h2>
                <div className="row g-4">
                    {services.map((s, i) => (
                        <div className="col-12 col-md-4" key={i}>
                            <div className="card h-100 bg-dark border-0">
                                <div className="card-body">
                                    <h5 className="card-title text-white">{s.title}</h5>
                                    <p className="card-text text-white-50">{s.desc}</p>
                                    <button className="btn btn-outline-warning" data-bs-toggle="modal" data-bs-target="#bookingModal">Reservar</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Servicios;