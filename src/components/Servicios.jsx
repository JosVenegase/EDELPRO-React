import React from 'react';
import {servicios} from '../data/servicios';
export default function Servicios(){return <section id="servicios"><h2 className="section-title">Nuestros Servicios</h2><div className="services">{servicios.map(s=><div className="service-card" key={s.titulo}><h3>{s.titulo}</h3><p>{s.descripcion}</p></div>)}</div></section>;}
