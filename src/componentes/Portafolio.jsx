import React from 'react'

const Portafolio = () => {
    const images = [8, 10, 11, 12, 5, 6];
    return (
        <section id="portfolio" className="py-5">
            <div className="container">
                <h2 className="text-gold mb-4">Portafolio</h2>
                <div className="row g-3">
                    <div className="col-6 col-md-4">
                        <img src="/img/8.jpg" className="img-fluid w-100 rounded-5  h-100 object-fit-cover" />
                    </div>
                    <div className="col-6 col-md-4">
                        <img src="/img/10.jpg" className="img-fluid w-100 rounded-5  h-100 object-fit-cover" />
                    </div>
                    <div className="col-6 col-md-4">
                        <img src="/img/11.jpg" className="img-fluid w-100 rounded-5  h-100 object-fit-cover" />
                    </div>
                    <div className="col-6 col-md-4">
                        <img src="/img/12.jpg" className="img-fluid w-100 rounded-5  h-100 object-fit-cover" />
                    </div>
                    <div className="col-6 col-md-4">
                        <img src="/img/9.png" className="img-fluid w-100 rounded-5  h-100 object-fit-cover" />
                    </div>

                    {/* {images.map(i => (
                        <div key={i} className="col-6 col-md-4">
                            <div className="ratio ratio-1x1 rounded overflow-hidden">
                                { reemplaza con imágenes reales }
                                {<img src={`https://picsum.photos/seed/nail${i}/800`} alt={`foto ${i}`} className="img-fluid w-100 rounded-5  h-100 object-fit-cover" /> }

                            </div>
                        </div>
                    ))} */}
                </div>
            </div>
        </section>
    )
}

export default Portafolio;