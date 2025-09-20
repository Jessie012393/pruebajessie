import React from 'react'
import barra from '../assets/barra.png'

function Componente4() {
  return (
    <div style={{display:'flex', gap:'18px', backgroundColor:'#000040', width:'380px', position:'relative', top:'-30px'}}>
      <img style={{width:'330px', height:'40px',position:'relative', left:'19px', top:'-10px'}} src={barra} alt="" />
    </div>
  )
}

export default Componente4
