import React from 'react'

const Portafolio = () => {
    const images = [1, 2, 3, 4, 5, 6];
    return (
        <section id="portfolio" className="py-5">
            <div className="container">
                <h2 className="text-gold mb-4">Portafolio</h2>
                <div className="row g-3">
                    {images.map(i => (
                        <div key={i} className="col-6 col-md-4">
                            <div className="ratio ratio-1x1 rounded overflow-hidden">
                                {/* reemplaza con imágenes reales */}
                                <img src={`https://picsum.photos/seed/nail${i}/800`} alt={`foto ${i}`} className="img-fluid w-100 h-100 object-fit-cover" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Portafolio;