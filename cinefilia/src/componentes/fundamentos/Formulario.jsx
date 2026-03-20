import estilos from './Formulario.module.css'
import {useState} from 'react'

export function Formulario(){

    const [nome, setNome] = useState('')
    const [sobrenome, setSobrenome] = useState('')
    const [mensagem, setMensagem] = useState('')

    const apresentarMensagem = (event) => {
        setMensagem(`Olá! ${nome} ${sobrenome}, seja bem-vindo!`)
        event.preventDefault()
    }

    return(
        <form 
            className={estilos.conteiner}
            onSubmit={apresentarMensagem}
        >

            <input 
                className={estilos.campo} 
                placeholder='Nome'
                value={nome}
                onChange={(event) => setNome(event.target.value)}
            />

            <input 
                className={estilos.campo} 
                placeholder='Sobrenome'
                value={sobrenome}
                onChange={(event) => setSobrenome(event.target.value)}
            />

            <button className={estilos.botao}>Ok</button>

            <p className={estilos.mensagem}>{mensagem}</p>
        </form>
    )
}