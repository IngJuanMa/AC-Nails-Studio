import React from 'react'

const Portafolio = () => {
    const images = [8, 10, 11, 12, 5, 6];
    return (
        <section id="portfolio" className="py-3"
            style={{
                backgroundImage: "url(/img/borroso.png)",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}>
            <div className="container py-1 text-center">
                <div className="mb-4">
                    <h1 className="text-white mb-2 fw-bold">Portafolio</h1>
                    <small >Algunos de nuestros trabajos</small>
                </div>

                <div className="row g-3">
                    <div className="col-6 col-md-4 p-1 mt-0">
                        <div className="position-relative"> 
                            <img
                                src="/img/8.jpg"
                                style={{ height: '11.3em', width: '11.3em' }}
                                className="img-fluid border rounded-5 object-fit-cover w-100"
                            />
                            <i className="bi bi-heart-fill position-absolute top-0 end-0 m-3 text-white fs-5 shadow-sm"></i>
                        </div>
                    </div>

                    <div className="col-6 col-md-4 p-1 mt-0">
                        <div className="position-relative"> 
                            <img
                                src="/img/10.jpg"
                                style={{ height: '11.3em', width: '11.3em' }}
                                className="img-fluid border rounded-5 object-fit-cover w-100"
                            />
                            <i className="bi bi-heart-fill position-absolute top-0 end-0 m-3 text-white fs-5 shadow-sm"></i>
                        </div>
                    </div>

                    <div className="col-6 col-md-4 p-1 mt-0">
                        <div className="position-relative"> 
                            <img
                                src="/img/14.jpeg"
                                style={{ height: '11.3em', width: '11.3em' }}
                                className="img-fluid border rounded-5 object-fit-cover w-100"
                            />
                            <i className="bi bi-heart-fill position-absolute top-0 end-0 m-3 text-white fs-5 shadow-sm"></i>
                        </div>
                    </div>

                    <div className="col-6 col-md-4 p-1 mt-0">
                        <div className="position-relative"> 
                            <img
                                src="/img/11.jpg"
                                style={{ height: '11.3em', width: '11.3em' }}
                                className="img-fluid border rounded-5 object-fit-cover w-100"
                            />
                            <i className="bi bi-heart-fill position-absolute top-0 end-0 m-3 text-white fs-5 shadow-sm"></i>
                        </div>
                    </div>

                    <div className="col-6 col-md-4 p-1 mt-0">
                        <div className="position-relative"> 
                            <img
                                src="/img/12.jpg"
                                style={{ height: '11.3em', width: '11.3em' }}
                                className="img-fluid border rounded-5 object-fit-cover w-100"
                            />
                            <i className="bi bi-heart-fill position-absolute top-0 end-0 m-3 text-white fs-5 shadow-sm"></i>
                        </div>
                    </div>

                    <div className="col-6 col-md-4 p-1 mt-0">
                        <div className="position-relative"> 
                            <img
                                src="/img/13.jpeg"
                                style={{ height: '11.3em', width: '11.3em' }}
                                className="img-fluid border rounded-5 object-fit-cover w-100"
                            />
                            <i className="bi bi-heart-fill position-absolute top-0 end-0 m-3 text-white fs-5 shadow-sm"></i>
                        </div>
                    </div>

                    <div className="col-6 col-md-4 p-1 mt-0">
                        <div className="position-relative"> 
                            <img
                                src="/img/16.jpeg"
                                style={{ height: '11.3em', width: '11.3em' }}
                                className="img-fluid border rounded-5 object-fit-cover w-100"
                            />
                            <i className="bi bi-heart-fill position-absolute top-0 end-0 m-3 text-white fs-5 shadow-sm"></i>
                        </div>
                    </div>

                    <div className="col-6 col-md-4 p-1 mt-0">
                        <div className="position-relative"> 
                            <img
                                src="/img/17.jpeg"
                                style={{ height: '11.3em', width: '11.3em' }}
                                className="img-fluid border rounded-5 object-fit-cover w-100"
                            />
                            <i className="bi bi-heart-fill position-absolute top-0 end-0 m-3 text-white fs-5 shadow-sm"></i>
                        </div>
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
        </section >
    )
}

export default Portafolio;