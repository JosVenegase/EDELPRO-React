import React, { useState } from 'react';
export default function Header(){
 const [abierto,setAbierto]=useState(false);
 return <header><div className="nav"><a href="#" className="logo"><img src="/img/logo.svg" alt="Productora Edelweiss" /></a><button type="button" className="hamburger" id="hamburger" aria-label="Abrir menú" aria-expanded={abierto} onClick={()=>setAbierto(!abierto)}><span/><span/><span/></button><ul className={`nav-menu ${abierto?'active':''}`} id="nav-menu">{[['Servicios','servicios'],['Experiencias','experiencias'],['Portafolio','portafolio'],['Cotizar','cotizar']].map(([label,id])=><li key={id}><a href={`#${id}`} onClick={()=>setAbierto(false)}>{label}</a></li>)}</ul></div></header>;
}
