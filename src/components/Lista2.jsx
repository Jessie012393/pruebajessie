import React from 'react'

function Lista2({items}) {
  return (
    <div>
      <h1>Lista de Frutas</h1>
      <ol>
        {items.map((fruta, index) => {
          const precioConIVA = fruta.precio * 1.2;
          return (
            <li key={index}>
              {fruta.nombre} — Precio sin IVA: ${fruta.precio}, Precio con IVA: ${precioConIVA.toFixed(2)}
            </li>
          );
        })}
      </ol>

    </div>
  )
}

export default Lista2
