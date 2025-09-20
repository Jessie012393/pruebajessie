import React, { useState } from 'react';
import lines from '../assets/lines.png';
import Mastercard from '../assets/Mastercard.png';

function Componente11({ cantidad, ajuste }) {
  const [valor, setValor] = useState(cantidad);

  const aumentar = () => setValor(prev => prev + ajuste);
  const disminuir = () => setValor(prev => prev - ajuste);

  return (
    <div style={{ backgroundColor: '#000040', width: '380px', height: '250px', justifyContent: 'center', alignItems: 'center', position: 'relative', top: '-22px' }}>
      <div style={{ display: 'flex', backgroundColor: '#c2c2d8ff', width: '340px', height: '180px', position: 'relative', top: '0px', left: '17px', borderRadius: '35px', background: 'linear-gradient(135deg,rgba(33, 9, 75, 0.9),rgba(100, 36, 125, 0.9),rgba(173, 86, 224, 0.9))' }}>
        <div>
          <h1 style={{ color: '#ffffffff', position: 'relative', top: '8px', left: '19px' }}>${valor.toFixed(2)}</h1>
          <p style={{ color: '#979797ff', position: 'relative', top: '30px', left: '19px', fontSize: '14px' }}>5489 7654 3210 7894</p>
          <p style={{ color: '#979797ff', position: 'relative', top: '20px', left: '19px', fontSize: '12px' }}>04/24</p>
        </div>
        <div>
          <img style={{ position: 'relative', left: '155px', top: '70px', width: '15px', height: '25px' }} src={lines} alt="" />
          <img style={{ position: 'relative', left: '130px', top: '120px', width: '25px', height: '19px' }} src={Mastercard} alt="" />
        </div>
      </div>

      
      <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '10px' }}>
        <button onClick={aumentar} style={{ padding: '6px 12px', borderRadius: '8px', backgroundColor: '#4CAF50', color: 'white', border: 'none' }}>+{ajuste}</button>
        <button onClick={disminuir} style={{ padding: '6px 12px', borderRadius: '8px', backgroundColor: '#f44336', color: 'white', border: 'none' }}>-{ajuste}</button>
      </div>
    </div>
  );
}

export default Componente11;