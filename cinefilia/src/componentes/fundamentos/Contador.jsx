import estilos from './Contador.module.css'
import {useState} from 'react'

export function Contador(){

    const [valor, setValor] = useState(0)

    const incrementar = () => setValor(valor + 1) 

    const decrementar = () => setValor(valor - 1)

    return(
        <div className={estilos.conteiner}>
            <h1 className={estilos.titulo}>Contador</h1>
            <div className={estilos.conteinerBotoes}>

                <div 
                    className={estilos.botao} 
                    onClick={incrementar}
                >+</div>
                
                <p className={estilos.valor}>{valor}</p>
                
                <div 
                    className={estilos.botao} 
                    onClick={decrementar}
                >-</div>

            </div>
        </div>
    )
}