import Image from "next/image";
import ListaEvents from "@/src/components/listaEvents";
import EventsPage from "@/src/components/events";
import Link from 'next/link';
import Navbar from '@/src/components/navbar';
import Banner from '@/src/components/banner';
import EventsHome from '@/src/components/eventsHome';
import styles from '@/src/styles/home.module.css';

const PREDICA = { titulo: 'Título de la última prédica', youtubeId: '' };

export default function Home() {
  return (

    <div className={styles.page}>
      <Navbar />
      <main className={styles.contenedor}>
        <Banner />

       <section id="conocenos" className={`${styles.tarjeta} ${styles.franja} ${styles.seccion}`}>
          <h2>Conócenos</h2>
          <Link className={styles.boton} href="/conocenos">Conocer más →</Link>
        </section>

      <EventsHome />
      
  <section id="predicas" className={styles.seccion}>
          <h2 className={styles.titulo}>Prédicas</h2>
          <div className={styles.tarjeta}>
            {PREDICA.youtubeId ? (
              <iframe
                className={styles.video}
                src={`https://www.youtube.com/embed/${PREDICA.youtubeId}`}
                title={PREDICA.titulo}
                loading="lazy"
                allowFullScreen
              />
            ) : (
              <div className={styles.videoVacio}>Aquí se mostrará la prédica de YouTube</div>
            )}
            <h3>{PREDICA.titulo}</h3>
          </div>
        </section>
      </main>

      <footer id="contacto" className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <h3>Dónde estamos</h3>
            <p>Dirección de la sede principal</p>
            <p>Otras sedes: ciudad, ciudad</p>
          </div>
          <div>
            <h3>Síguenos</h3>
            <p><a href="#">Instagram</a> · <a href="#">YouTube</a> · <a href="#">Facebook</a></p>
          </div>
          <div>
            <h3>Contacto</h3>
            <p>Teléfono o WhatsApp</p>
            <p>correo@ejemplo.com</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
      

