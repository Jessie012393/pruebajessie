import React from 'react'

function Lista({items}) {
  return (
    <div>
    <ol>
        {
            items.map((item, index) =>(

             <li key={index}>{item}</li>
            ))
        }

     </ol>

    </div>
  )
}

export default Lista
