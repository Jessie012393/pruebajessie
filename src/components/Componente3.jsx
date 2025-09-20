import React from 'react';
import ball from '../assets/ball.png';
import amazon from '../assets/amazon.png';
import youtube from '../assets/youtube.png';
import paypal from '../assets/paypal.png';

const transactions = [
  {
    logo: ball,
    title: 'Dribbble',
    date: '13 jan 22',
    amount: '-$102.24',
    time: '3:24 PM'
  },
  {
    logo: amazon,
    title: 'Amazon Shopping',
    date: '12 jan 22',
    amount: '$32.24',
    time: '2:35 PM'
  },
  {
    logo: youtube,
    title: 'YouTube TV',
    date: '9 jan 22',
    amount: '-$20',
    time: '6:10 PM'
  },
  {
    logo: paypal,
    title: 'Paypal',
    date: '7 jan 22',
    amount: '$800',
    time: '6:10 PM'
  }
];

function Componente3() {
  return (
    <div style={{ position: 'relative', top: '-25px', backgroundColor: '#000040', width: '360px', height: '270px', padding: '10px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
        <h3 style={{ color: '#fff', margin: 0,position:'relative', left:'10px' }}>Transaction details</h3>
        <p style={{ color: '#fff', margin: 0,position:'relative', left:'-18px'  }}>Ingresos Gastos</p>
      </div>

      {transactions.map((tx, index) => (
        <div key={index} style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '8px 0',
          
        }}>
          {/* Izquierda: ícono + título + fecha */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <img src={tx.logo} alt={tx.title} style={{ width: '40px', height: '40px', position:'relative', left:'10px' }} />
            <div>
              <p style={{ color: '#fff', margin: 0, position:'relative', left:'22px' }}>{tx.title}</p>
              <p style={{ color: '#979797', fontSize: '13px', margin: 0,position:'relative', left:'22px' }}>{tx.date}</p>
            </div>
          </div>

          {/* Derecha: monto + hora */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
            <p style={{ color: '#fff', margin: 0,marginRight: '16px' }}>{tx.amount}</p>
            <p style={{ color: '#979797', fontSize: '13px', margin: 0,marginRight: '16px'  }}>{tx.time}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Componente3;