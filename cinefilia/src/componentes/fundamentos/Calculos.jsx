import estilos from './Calculos.module.css'
import {useState} from 'react'

export function Calculos(){

    const [n1, setN1] = useState()
    const [n2, setN2] = useState()
    const [resultado, setResultado] = useState()

    const somar = (event) => {
        setResultado(Number(n1) + Number(n2))
        event.preventDefault()
    }

    const subtrair = (event) => {
        setResultado(Number(n1) - Number(n2))
        event.preventDefault()
    }

    const multiplicar = (event) => {
        setResultado(Number(n1) * Number(n2))
        event.preventDefault()
    }

    const dividir = (event) => {
        setResultado(Number(n1) / Number(n2))
        event.preventDefault()
    }

    return(
        <form className={estilos.conteiner}>

            <div className={estilos.conteinerRotulo}>
                <p className={estilos.rotulo}>Número 1</p>
                <p className={estilos.rotulo}>Número 2</p>
                <p className={estilos.rotulo}>Resultado</p>
            </div>

            <div className={estilos.conteinerCampos}>

                <input 
                    className={estilos.campo}
                    value={n1}
                    onChange={(event) => setN1(event.target.value)}
                />

                <input 
                    className={estilos.campo}
                    value={n2}
                    onChange={(event) => setN2(event.target.value)}
                />

                <p className={estilos.resultado}>{resultado}</p>
            </div>

            <div className={estilos.conteinerBotao}>
                <button
                    className={estilos.botao}
                    onClick={somar}
                >Somar</button>

                <button
                    className={estilos.botao}
                    onClick={subtrair}
                >Subtrair</button>

                <button
                    className={estilos.botao}
                    onClick={multiplicar}
                >Multiplicar</button>

                <button
                    className={estilos.botao}
                    onClick={dividir}
                >Dividir</button>
            </div>


        </form>
    )
}
