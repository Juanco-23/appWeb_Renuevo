'use client';

import { useState } from 'react';
import styles from '@/src/styles/home.module.css';

const ENLACES = [
  { texto: 'Inicio', href: '#inicio' },
  { texto: 'Conócenos', href: '#conocenos' },
  { texto: 'Eventos', href: '#eventos' },
  { texto: 'Prédicas', href: '#predicas' },
  { texto: 'Contacto', href: '#contacto' },
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);

  return (
    <header className={styles.toolbar}>
      <div className={styles.toolbarInner}>
        <div className={styles.logo} aria-label="Logo de la iglesia">R</div>

        <button
          className={styles.hamburguesa}
          aria-label="Abrir menú"
          aria-expanded={abierto}
          onClick={() => setAbierto(!abierto)}
        >
          ☰
        </button>

        <nav className={styles.nav} aria-label="Principal">
          <ul className={`${styles.menu} ${abierto ? styles.menuAbierto : ''}`}>
            {ENLACES.map((e) => (
              <li key={e.href}>
                <a href={e.href} onClick={() => setAbierto(false)}>{e.texto}</a>
              </li>
            ))}
          </ul>
        </nav>

        <input className={styles.buscador} placeholder="Buscar (próximamente)" disabled aria-label="Buscador" />
      </div>
    </header>
  );
}