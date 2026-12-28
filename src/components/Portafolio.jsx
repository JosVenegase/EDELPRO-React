import React from 'react';
import {imagenesPortafolio} from '../data/portfolio';
export default function Portafolio(){return <section id="portafolio"><h2 className="section-title">Portafolio</h2><div className="gallery">{imagenesPortafolio.map((imagen,i)=><div className="gallery-item" key={`${imagen}-${i}`}><img src={`/img/${imagen}`} alt={`Evento Edelweiss ${i+1}`} loading="lazy" /></div>)}</div></section>;}
