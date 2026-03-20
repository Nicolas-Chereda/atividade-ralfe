import estilos from './Login.module.css'
import { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ImEnter } from 'react-icons/im'
import { MdAutoStories } from "react-icons/md"
import {IoMdPersonAdd} from "react-icons/io"
import { LayoutContexto } from '../contextos/LayoutContexto'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { ModalMensagem } from '../componentes/ModalMensagem'

import fundo from '../assets/imagens/fundoLogin.jpg'

const loginSchema = z.object({

    email: z.string()
            .email({message: 'Informe um e-mail válido.'}),

    senha: z.string()
            .length(6, {message: 'Informe uma senha com 6 caracteres.'})
})

export function Login(){

    const { emailUsuarioContexto } = useContext(LayoutContexto) //Chama os valores de email e senha para serem somente lidos.
    const { senhaUsuarioContexto } = useContext(LayoutContexto)
    
    const { register,handleSubmit,formState:{errors} } = useForm({ resolver: zodResolver(loginSchema) })

    const navegacao = useNavigate()

    const [modalMensagem, setModalMensagem] = useState('')

    const autenticarUsuario = (data) => {
        if(data.email == emailUsuarioContexto && data.senha == senhaUsuarioContexto){   //Se os dados digitados no login forem os mesmo do cadastro vai pra página principal.
            navegacao('principal')
        }

        else {
            setModalMensagem('Email ou senha incorretos')   // Altera mensagem do modal, fazendo com que ele apareça
        }
    }

    return(
        <div className={estilos.conteiner}>
            <div className={estilos.imagemConteiner}>
                <img 
                    className={estilos.imagem}
                    src={fundo}
                />     
            </div>

            <h1 className={estilos.titulo}>Cinefilia</h1>

            <form 
                className={estilos.formulario}
                onSubmit={handleSubmit(autenticarUsuario)}
            >

                <input 
                    {...register('email')}
                    className={estilos.campo}
                    placeholder='E-mail'            
                />
                { errors.email && <p className={estilos.mensagem}>{errors.email.message}</p> }

                <input 
                    {...register('senha')}
                    className={estilos.campo}
                    placeholder='Senha'      
                    type='password'      
                />
                { errors.senha && <p className={estilos.mensagem}>{errors.senha.message}</p> }

                <button 
                    className={estilos.botao}
                >
                    <ImEnter className={estilos.icone}/>
                    Entrar
                </button>                

            </form>

            <Link 
                className={estilos.novoUsuario}                     //Botão para a página de cadastro
                to={'novoUsuario'}
            >
                <IoMdPersonAdd className={estilos.icone}/>
                Cadastre-se
            </Link>

            <Link
                className={estilos.link}
                to={'fundamentos'}
            >
                <MdAutoStories 
                    className={estilos.icone}
                    size={18} 
                />    
                Fundamentos
            </Link>

            <ModalMensagem
                exibir={modalMensagem !== ''} // Se tiver mensagem a ser exibida, o modal aparece e executa a função ocultar quando clica no botão fechar
                texto={modalMensagem}
                ocultar={() => {
                    setModalMensagem('')
                }}
            />

        </div>
    )
}
