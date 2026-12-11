'use client';

import { useEffect, useState } from 'react';
import styles from '@/src/styles/home.module.css';

const IMAGENES = ['/banner1.jpg', '/banner2.jpg', '/banner3.jpg', '/banner4.jpg'];

export default function Banner() {
  const [indice, setIndice] = useState(0);
  const [pausa, setPausa] = useState(false);

  useEffect(() => {
    if (pausa) return;
    const id = setInterval(() => setIndice((v) => (v + 1) % IMAGENES.length), 4000);
    return () => clearInterval(id);
  }, [pausa]);

  return (
    <section
      id="inicio"
      className={`${styles.banner} ${styles.seccion}`}
      onMouseEnter={() => setPausa(true)}
      onMouseLeave={() => setPausa(false)}
      aria-roledescription="carrusel"
    >
      {IMAGENES.map((src, n) => (
        <img
          key={src}
          src={src}
          alt=""
          className={`${styles.bannerImg} ${n === indice ? styles.bannerImgActiva : ''}`}
          onError={(e) => { e.currentTarget.style.display = 'none'; }}
        />
      ))}
      <div className={styles.bannerSombra} />
      <div className={styles.bannerTexto}>
        <h1>Bienvenidos a Renuevo</h1>
        <p>Una comunidad para crecer juntos</p>
      </div>
      <div className={styles.puntos}>
        {IMAGENES.map((_, n) => (
          <button
            key={n}
            aria-label={`Ir a la imagen ${n + 1}`}
            className={`${styles.punto} ${n === indice ? styles.puntoActivo : ''}`}
            onClick={() => setIndice(n)}
          />
        ))}
      </div>
    </section>
  );
}