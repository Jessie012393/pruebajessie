import React from 'react'
import foto from '../assets/foto.png'


function Componente1() {
  return (
    <div style={{backgroundColor:'#000040', width:'380px', justifyContent:'center', alignItems:'center' }}>
      <div style={{display:'flex',gap:'100px'}}>
        <h1 style={{position:'relative',top:'0px', left:'15px',color:'white'}}>Hello,</h1>
        <img style={{position:'relative',top:'30px', left:'120px', width:'50px', height:'50px'}} src={foto} alt="" />
      </div>
      <p style={{color:'white',position:'relative',top:'-30px', left:'15px' }}>Bryce Turner</p>
      
      
    </div>
  )
}

export default Componente1
