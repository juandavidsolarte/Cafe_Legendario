import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { registerVisit } from '../services/visitService';
import Logo from './Logo';
import styles from './Footer.module.css';

export default function Footer() {
  const [visits, setVisits] = useState(null);
  const hasRegistered = useRef(false);

  useEffect(() => {
    if (hasRegistered.current) return;
    hasRegistered.current = true;

    let active = true;
    registerVisit().then((count) => {
      if (active && typeof count === 'number') {
        setVisits(count);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <Logo />
          <p>Una guía abierta para aprender del café: de la finca a la taza, sin registros ni compras.</p>
        </div>
        <nav aria-label="Secciones" className={styles.links}>
          <Link to="/cultura">Cultura del café</Link>
          <Link to="/variedades">Variedades</Link>
          <Link to="/metodos">Métodos de preparación</Link>
          <Link to="/recetas">Recetario</Link>
        </nav>
      </div>
      <p className={`container ${styles.legal}`}>
        <span>
          Proyecto académico, Desarrollo de Software II, Universidad del Valle, {new Date().getFullYear()}.
        </span>
        {visits !== null && (
          <span className={styles.visits} data-testid="visit-counter">
            Visitas registradas: {visits.toLocaleString('es-CO')}
          </span>
        )}
      </p>
    </footer>
  );
}
