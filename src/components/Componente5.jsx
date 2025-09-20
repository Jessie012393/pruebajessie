import React from 'react'
import back from '../assets/back.png'
import Schedule from '../assets/Schedule.png'

function Componente5(props) {
  return (
    <div style={{position:'relative',top:'-21px', backgroundColor:'#000040', width:'380px', height:'365px'}}>
      <div style={{display:'flex', gap:'18px'}}>
        <img style={{position:'relative', top:'20px', left:'17px',width:'20px',height:'20px'}} src={back} alt="" />
        <h3 style={{color:'#ffffffff',position:'relative',top:'0px', left:'90px'}}>Analyze</h3>
        <p style={{color:'#ffffffff',position:'relative',top:'30px', left:'165px'}}>Oct - Feb</p>
      </div>
      <div><img style={{position:'relative', top:'20px', left:'20px',width:'330px',height:'200px'}} src={Schedule} alt="" /></div>
      <div>
         <p style={{color:'#ffffffff',position:'relative',top:'20px', left:'145px'}}>Total balance</p>
         <h1 style={{color:'#ffffffff',position:'relative',top:'8px', left:'123px'}}>{props.cantidad}</h1>
       </div>
    </div>
  )
}

export default Componente5
