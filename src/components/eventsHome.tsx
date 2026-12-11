'use client';

import { useEffect, useState } from 'react';
import { listEventsInOrder } from '@dataconnect/generated';
import type { ListEventsInOrderData } from '@dataconnect/generated';
import { getDataConnectInstance } from '@/src/lib/conexion';
import styles from '@/src/styles/home.module.css';

type Evento = ListEventsInOrderData['events'][number];

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleString('es-CO', {
    dateStyle: 'full',
    timeStyle: 'short',
    timeZone: 'America/Bogota',
  });
}

export default function EventosHome() {
  const [events, setEventos] = useState<Evento[]>([]);
  const [Loading, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    async function cargar() {
      try {
        const dc = getDataConnectInstance();
        const { data } = await listEventsInOrder(dc);
        const limite = Date.now() - 24 * 60 * 60 * 1000;
        setEventos(data.events.filter((e) => new Date(e.eventDate).getTime() >= limite));
      } catch (e: any) {
        console.error(e?.message ?? e);
        setError('No se pudieron cargar los eventos.');
      } finally {
        setCargando(false);
      }
    }
    cargar();
  }, []);

  let contenido;
  if (Loading) {
    contenido = <p className={styles.mensaje}>Cargando eventos...</p>;
  } else if (error) {
    contenido = <p className={styles.mensaje}>{error}</p>;
  } else if (events.length === 0) {
    contenido = <p className={styles.mensaje}>No hay eventos próximos.</p>;
  } else {
    const actual = events[indice % events.length];
    const anterior = () => setIndice((indice - 1 + events.length) % events.length);
    const siguiente = () => setIndice((indice + 1) % events.length);

    contenido = (
      <>
        <div className={styles.rejilla}>
          <div className={styles.tarjeta}>
            <h3>Próximos eventos</h3>
            <ul className={styles.listaEv}>
              {events.map((e) => (
                <li key={e.idEvent} className={styles.itemEv}>
                  <strong>{e.name}</strong>
                  <small>{formatDate(e.eventDate)}</small>
                  {e.description && <small>{e.description}</small>}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.carrusel}>
            <img
              key={actual.idEvent}
              src={actual.imageUrl}
              alt={actual.name}
              className={styles.carruselImg}
              onError={(ev) => { ev.currentTarget.style.display = 'none'; }}
            />
            <button className={`${styles.flecha} ${styles.izq}`} onClick={anterior} aria-label="Evento anterior">‹</button>
            <button className={`${styles.flecha} ${styles.der}`} onClick={siguiente} aria-label="Evento siguiente">›</button>
            <div className={styles.carruselPie}>
              <h3>{actual.name}</h3>
              <p>{formatDate(actual.eventDate)}</p>
            </div>
          </div>
        </div>

        <div className={`${styles.tarjeta} ${styles.proximo}`}>
          <h3>Próximo evento</h3>
          <strong>{events[0].name}</strong>
          <p>{formatDate(events[0].eventDate)}</p>
        </div>
      </>
    );
  }

  return (
    <section id="eventos" className={styles.seccion}>
      <h2 className={styles.titulo}>Eventos</h2>
      {contenido}
    </section>
  );
}