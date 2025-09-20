import React from 'react'
import foto from '../assets/foto.png'
import lines from '../assets/lines.png'
import Mastercard from '../assets/Mastercard.png'

function Componente6(props) {
  return (
    <div style={{position:'relative',top:'-20px', backgroundColor:'#000040', width:'380px', height:'520px'}}>
      <div style={{display:'flex'}}>
        <h1 style={{position:'relative',top:'15px', left:'15px',color:'white', fontSize:'28px'}}>Bank Cards</h1>
        <img style={{position:'relative',top:'17px', left:'155px', width:'50px', height:'50px'}} src={foto} alt="" />
      </div>
      <div>
        <p style={{color:'#979797ff',position:'relative',top:'12px', left:'19px', fontSize:'14px'}}>Balance</p>
        <h1 style={{color:'#ffffffff',position:'relative',top:'-3px', left:'18px'}}>{props.cantidad}</h1>
      </div>
      <div style={{display:'flex',gap:'10px', overflowX:'auto'}}>
        <div style={{display:'flex',backgroundColor:'#c2c2d8ff', width:'200px',height:'300px',position:'relative', top:'0px', left:'17px', borderRadius:'35px', background:'linear-gradient(135deg,rgba(33, 9, 75, 0.9),rgba(100, 36, 125, 0.9),rgba(173, 86, 224, 0.9))' }}>
          <div style={{display:'flex'}}>
            <img style={{position:'relative',top:'37px', left:'90px', width:'20px', height:'29px', transform:'rotate(-90deg)'}} src={lines} alt="" />
            <img style={{position:'relative',top:'44px', left:'124px', width:'32px', height:'24px', transform:'rotate(-90deg)'}} src={Mastercard} alt="" />
          </div>
          <div style={{display:'flex'}}>
           <p style={{position:'relative',top:'162px', left:'60px', width:'20px', height:'29px', writingMode:'vertical',color:'#ffffffff',fontSize:'14px'}} >5489444444442345</p>
           <p style={{position:'relative',top:'175px', left:'0px', width:'140px', height:'29px', transform:'rotate(-90deg)',color:'#ffffffff',fontSize:'14px'}} >04/24</p>
          </div>
        </div>
        <div style={{display:'flex',backgroundColor:'#c2c2d8ff', width:'200px',height:'300px',position:'relative', top:'0px', left:'17px', borderRadius:'35px', background:'linear-gradient(135deg,rgba(33, 9, 75, 0.9),rgba(100, 36, 125, 0.9),rgba(173, 86, 224, 0.9))' }}>
          <div style={{display:'flex'}}>
            <img style={{position:'relative',top:'37px', left:'90px', width:'20px', height:'29px', transform:'rotate(-90deg)'}} src={lines} alt="" />
            <img style={{position:'relative',top:'44px', left:'124px', width:'32px', height:'24px', transform:'rotate(-90deg)'}} src={Mastercard} alt="" />
          </div>
          <div style={{display:'flex'}}>
           <p style={{position:'relative',top:'162px', left:'60px', width:'20px', height:'29px', writingMode:'vertical',color:'#ffffffff',fontSize:'14px'}} >5489444444442345</p>
           <p style={{position:'relative',top:'175px', left:'0px', width:'140px', height:'29px', transform:'rotate(-90deg)',color:'#ffffffff',fontSize:'14px'}} >04/24</p>
          </div>
        </div>
        <div></div>
      </div>
    </div>
  )
}

export default Componente6
