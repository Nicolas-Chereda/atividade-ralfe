import estilos from './Botao.module.css'

export function Botao({rotulo}){
    return(
        <div className={estilos.conteiner}>
            <p className={estilos.texto}>{rotulo}</p>
        </div>        
    )
}
