import React from 'react'
import Analyze from '../assets/Analyze.png'
import Calendar from '../assets/Calendar.png'
import Document from '../assets/Document.png'
import Collect from '../assets/Collect.png'

function Componente2() {
  return (
    <div style={{display:'flex', gap:'18px', backgroundColor:'#000040', width:'380px', position:'relative', top:'-25px'}}>
       <div>
          <img style={{width:'70px',height:'70px', position:'relative', left:'15px'}} src={Analyze} alt="" />
           <p style={{color:'white',position:'relative', left:'25px',top:'-16px'}}>Analize</p>
       </div>
      <div>
           <img style={{width:'70px',height:'70px', position:'relative', left:'19px'}} src={Calendar} alt="" />
           <p style={{color:'white',position:'relative', left:'25px',top:'-16px'}}>Calendar</p>
      </div>
      <div>
          <img style={{width:'70px',height:'70px',position:'relative', left:'19px'}} src={Document} alt="" />
           <p style={{color:'white',position:'relative', left:'21px',top:'-16px'}}>Document</p>
      </div>
      <div>
          <img style={{width:'70px',height:'70px',position:'relative', left:'19px'}} src={Collect} alt="" />
          <p style={{color:'white',position:'relative', left:'29px', top:'-16px'}}>Collect</p>
      </div>
    </div>
  )
}

export default Componente2
