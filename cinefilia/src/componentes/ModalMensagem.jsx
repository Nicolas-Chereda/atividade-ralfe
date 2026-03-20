import estilos from './ModalMensagem.module.css'

export function ModalMensagem({exibir, ocultar, texto}) {

    if (exibir) {

        return(
            <div className={estilos.conteiner}>

                <p className={estilos.titulo}>Autenticação</p>

                <div className={estilos.conteinerMensagem}>
                    <p className={estilos.mensagem}>{texto}</p>
                </div>
                
                <button 
                    className={estilos.botao}
                    onClick={ocultar}
                >Fechar</button>    

            </div>
        )    
    }
}