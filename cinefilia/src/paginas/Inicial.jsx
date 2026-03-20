import estilos from './Inicial.module.css'
import { useContext } from 'react'
import { LayoutContexto } from '../contextos/LayoutContexto'

export function Inicial(){

    const { nomeUsuarioContexto } = useContext(LayoutContexto)

    return(
        <main className={estilos.conteiner}>
            <p className={estilos.titulo}>{`Olá, ${nomeUsuarioContexto}`}</p>
        </main>
    )
}