import React from 'react'
import { useNavigate } from 'react-router-dom'
import Daniel from '../assets/Daniel.jpeg'
import Lizeth from '../assets/Lizeth.jpeg'
import Yineth from '../assets/Yineth.png'
import estilos from '../styles/_nosotros.scss'

const Nosotros = () => {
    const navigate = useNavigate()

  return (
      <div className='nosotros'>
   <center><h1 onClick={() => navigate('/map')} className='tituloN lowPriceTitle'>Equipo Low Price App</h1></center>
    <div className='generalNosotros'>
        <div>
            <img className='imgD' src={Daniel} alt="" />
            <p>Daniel josé Correa</p>
            <p>Desarrollador Front-End</p>  
        </div>
    </div>
    <div className='p1'>
    <p>Lou Price App es una herramienta que surge como respuesta a las necesidades de aquellas personas
        que tienen vehículos y no han logrado encontrar una estación de gasolina confiable, con precios justos, 
        con los productos indicados y de la calidad requerida.
    </p>
    <p>
        En Low Price App encontrarás una Herramienta confiable y fácil de navegar con la cual podrás
        tomar la mejor decisión para tí y tu vehículo.
    </p>
    </div>
    </div>
  )
}

export default Nosotros