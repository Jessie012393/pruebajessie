import { useState } from 'react'
import Componente1 from './components/Componente1'
import Header from './components/Header'
import Lista from './components/Lista'
import Lista2 from './components/Lista2'
import Componente2 from './components/Componente2'
import Componente3 from './components/Componente3'
import Componente4 from './components/Componente4'
import Componente5 from './components/Componente5'
import Componente6 from './components/Componente6'
import Componente11 from './components/Componente11'



function App() {
  const [count, setCount] = useState(0)
  const lista = ["Juana","Rosa","Linda","Erika"]
  const frutas = [
  { nombre: "Manzana", precio: "2000" },
  { nombre: "Banana", precio: "500" },
  { nombre: "Pera", precio: "3000" },
  { nombre: "Sandia", precio: "2500" }
  ]

  return (
    <>
   <Componente1></Componente1>
   <Componente11 cantidad={1924.35} ajuste={100} ></Componente11>
   <Componente2></Componente2>
   <Componente3></Componente3>
   <Componente4></Componente4>
   <Componente5 cantidad="$1.924,35"></Componente5>
   <Componente3></Componente3>
   <Componente4></Componente4>
   <Componente6 cantidad="$1.924,35"></Componente6>
   <Componente4></Componente4>
   
   </>
  )
}

export default App
