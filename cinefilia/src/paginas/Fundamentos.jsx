import estilos from './Fundamentos.module.css'
import { Link } from 'react-router-dom'
import { Botao } from '../componentes/fundamentos/Botao'
import { Contador } from '../componentes/fundamentos/Contador'
import { Formulario } from '../componentes/fundamentos/Formulario'
import { Calculos } from '../componentes/fundamentos/Calculos'

import camera from '../assets/imagens/camera.jpg'
import { ImFilm } from 'react-icons/im'
import { IoMdArrowRoundBack } from 'react-icons/io'
import VideoIcone from "../assets/icones/video.svg?react"

export function Fundamentos() {

    return(
        <div className={estilos.conteiner}>

            <div className={estilos.cabecalho}>

                <Link
                    className={estilos.link}
                    to={'/'}
                >
                    <IoMdArrowRoundBack 
                        size={34}
                    />
                </Link>

                <h1 className={estilos.titulo}>Fundamentos</h1>

            </div>

            <div className={estilos.conteudo}>

                <h2 className={estilos.subtitulo}>Componentes JSX</h2>
                <p className={estilos.texto}>
                Páginas: componentes jsx que ocupará todo espaço disponivel em tela<br/>
                Componentes: partes do layout que possuem maior complexidade e/ou que se repetem na mesma ou em outras páginas</p>
   
                <h2 className={estilos.subtitulo}>Props</h2>
                <p className={estilos.texto}>Passagem de parâmetros para componentes</p>
                <div className={estilos.conteinerBotoes}>
                    <Botao rotulo="Entrar" />
                    <Botao rotulo="Ok" />
                    <Botao rotulo="Cancelar" />
                    <Botao rotulo="Confirmar" />
                    <Botao rotulo="Sair" />
                </div>

                <h2 className={estilos.subtitulo}>State</h2>
                <p className={estilos.texto}>Armazenamento de dados em componentes</p>
                <Contador />

                <h2 className={estilos.subtitulo}>Formulario controlado</h2>
                <p className={estilos.texto}>Vínculo entre inputs e states</p>
                <Formulario />

                <h2 className={estilos.subtitulo}>Calculos</h2>
                <p className={estilos.texto}>Conversão de tipos</p>
                <Calculos />

                <h2 className={estilos.subtitulo}>Tela Modal</h2>
                <p className={estilos.texto}>
                Comunicação direta (componente pai para filho): Passagem de valores por props<br/>
                Comunicação indireta (componente filho para pai): Passagem de funções por props</p>     

                <h2 className={estilos.subtitulo}>Constantes</h2>
                <p className={estilos.texto}>Variáveis de CSS em global.css (Cores e Fontes)</p>

                <h2 className={estilos.subtitulo}>Navegação básica (react-router-dom)</h2>
                <p className={estilos.texto}>
                BrowserRouter, Routes e Route <br/>
                Link</p>

                <h2 className={estilos.subtitulo}>Imagens</h2>
                <p className={estilos.texto}>Repositório remoto</p>
                <p className={estilos.texto}><a href='https://unsplash.com/pt-br' target='_blank'>Exemplo repositório: Unsplash</a></p>
                <img 
                    className={estilos.imagem}
                    src={'https://plus.unsplash.com/premium_photo-1682125771198-f7cbed7cb868?q=80&w=1460&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}
                />

                <p className={estilos.texto}><a href='https://picsum.photos/' target='_blank'>Imagens aleatórias: Lorem Picsum</a></p>
                <img 
                    className={estilos.imagem}
                    src={'https://picsum.photos/200'}
                />

                <p className={estilos.texto}>Arquivos locais</p>
                <p className={estilos.texto}><a href='https://www.iloveimg.com/pt' target='_blank'>Tratamento de imagens: ILoveIMG</a></p>
                <img 
                    className={estilos.imagem}
                    src={camera}
                />                
                
                <h2 className={estilos.subtitulo}>Ícones</h2>
                <p className={estilos.texto}>Repositório remoto</p>
                <p className={estilos.texto}>
                    <a href='https://react-icons.github.io/react-icons/' target='_blank'>React-Icons</a><br/>
                    <a href='https://www.npmjs.com/package/react-icons' target='_blank'>Instalação</a>
                </p>
                <ImFilm 
                    size={75}
                    color='#6c757d'
                />

                <p className={estilos.texto}>Arquivos SVG locais</p>
                <p className={estilos.texto}><a href='https://www.npmjs.com/package/vite-plugin-svgr' target='_blank'>Instalação: vite-plugin-svgr</a></p>
                <p className={estilos.texto}>Editar vite.config.ts</p>
                <VideoIcone 
                    width={75} 
                    height={75} 
                    fill='#6c757d'
                />

                <h2 className={estilos.subtitulo}>ContextAPI</h2>
                <p className={estilos.texto}>Componente de acesso compartilhado</p>

                <h2 className={estilos.subtitulo}>Validação de entrada de dados</h2>
                <p className={estilos.texto}>React Hook Form + Zod</p>

            </div>

        </div>
    )
}