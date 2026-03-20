import estilos from './Cabecalho.module.css'

export function Cabecalho(){
    return(
        <header className={estilos.conteiner}>
            <h1 className={estilos.titulo}>Cinefilia</h1>
        </header>
    )
}
