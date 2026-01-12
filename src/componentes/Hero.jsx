import React from 'react';
import { motion } from 'framer-motion';
import '../css/hero.css';
import SelectedDate from './SelectedDate';

const Hero = () => {
  return (
    <section
      className="hero text-center"
      style={{ backgroundColor: '#000', height: '95vh' }}
    >
      <div
        className="d-flex justify-content-center align-content-center imagen-angela"
        style={{ height: '49vh' }}
      >
        <motion.img
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          style={{ width: '7em', height: '7em' }}
          className="mt-auto"
          src="/img/6.png"
          alt="logotipo blanco"
        />
      </div>

      {/* Animación de subida para el banner */}
      <motion.div
        className="p-1 banner shadow border justify-content-center"
        style={{ height: '46vh' }}
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
      >
        <div
          className="p-2 px-3 container border gap-2 d-flex justify-content-center align-items-center banner_2"
          style={{ backgroundColor: '#E3DED8' }}
        >
          <img
            src="/img/5.png"
            style={{ width: '5.8em', height: '6.5em', borderRadius: '35px' }}
            alt="imagen de referencia"
          />
          <div className="w-75 ps-3 text-start ">
            <div
              className="rounded-5 p-1 w-75 mb-2"
              style={{ background: '#454748ff' }}
            >
              <h4 className="text-center mb-0" style={{ fontSize: '0.7rem' }}>
                Variedad de Estilos
              </h4>
            </div>
            <small className="text-black fw-bold" style={{ fontSize: '1.3rem' }}>
              Manicure Art
            </small>
            <div className="d-flex gap-2 my-2">
              <div className="avatar-container">
                <img
                  src="/img/9.png"
                  alt="avatar"
                  className="avatar"
                />
                {/* <div className="check-icon">✔</div> */}
              </div>
              <div className="d-flex text-start flex-column justify-content-center">
                <h6 className="text-black" style={{ fontSize: '11px' }}>
                  <strong>Estilista:</strong> Angela María Castro
                </h6>
                <small className='text-black' style={{ fontSize: '11px' }}>AC Nails Studio</small>
              </div>
            </div>
          </div>
        </div>

        <div className="my-4 d-flex mx-2">
          <div className="w-50 d-flex flex-column">
            <h6 className="text-center text-black-50 mb-2" style={{ fontSize: '0.8rem' }}>
              Variedad de técnicas
            </h6>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ display: 'flex', position: 'relative' }}>
                <img
                  src="/img/8.jpg"
                  alt="inspo"
                  style={{
                    width: '3em',
                    height: '3em',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid white',
                    position: 'relative',
                    zIndex: 3,
                  }}
                />
                <img
                  src="/img/12.jpg"
                  alt="inspo"
                  style={{
                    width: '3em',
                    height: '3em',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid white',
                    position: 'relative',
                    left: '-0.8em',
                    zIndex: 2,
                  }}
                />
                <img
                  src="/img/11.jpg"
                  alt="inspo"
                  style={{
                    width: '3em',
                    height: '3em',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid white',
                    position: 'relative',
                    left: '-1.6em',
                    zIndex: 1,
                  }}
                />
                <small
                  style={{
                    background: '#000000d5',
                    color: 'white',
                    fontSize: '0.9em',
                    borderRadius: '50%',
                    width: '3em',
                    height: '3em',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    left: '-2.4em',
                    zIndex: 0,
                  }}
                >
                  +6
                </small>
              </div>
            </div>
          </div>

          <div style={{ width: '1px', background: '#0000006d' }}></div>
          <div className="w-100">
            <SelectedDate />
          </div>
        </div>

        <motion.div
          className="mt-1 w-100"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <a
            className="btn btn-sm rounded-4 shadow p-1 me-2 w-50"
            style={{
              border: '1px solid black',
              backgroundColor: '#000000d5',
              height: '2.3em',
              fontSize: '0.9em',
            }}
            href="#"
            data-bs-toggle="modal"
            data-bs-target="#bookingModal"
          >
              Solicitar cita
          </a>
          <a
            className="btn btn-sm rounded-4 shadow text-black px-4"
            href="#portfolio"
            style={{
              border: '1px solid black',
              height: '2.3em',
              fontSize: '0.9em',
            }}
          >
            Ver portafolio
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
