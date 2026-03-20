import estilos from './NovoUsuario.module.css'
import { ModalMensagem } from '../componentes/ModalMensagem'
import { useState } from 'react'
import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { LayoutContexto } from '../contextos/LayoutContexto'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const perfilSchema = z.object({

    nome: z.string()
        .min(2, {message: 'Informe um nome válido.'}),

    email: z.string()
        .email({message: 'Informe um e-mail válido.'}),                             // Verificação e mensagem de erro para os campos de cadastro

    senha: z.string()
        .min(6, {message: 'A senha precisa ter no mínimo 6 caracteres.'})
})

export function NovoUsuario(){

    const [modalMensagem, setModalMensagem] = useState('')

    const { setEmailUsuarioContexto } = useContext(LayoutContexto)  // pega a função de alterar os dados do usuário da página contexto
    const { setSenhaUsuarioContexto } = useContext(LayoutContexto)
    const { setNomeUsuarioContexto } = useContext(LayoutContexto)

    const { register, handleSubmit, formState:{errors} } = useForm({
        resolver: zodResolver(perfilSchema)
    })

    const navegacao = useNavigate()

    const criarPerfil = (data) => {
                                                 // ao criar perfil, pega os dados que estão no campo e guarda nas variáveis do contexto
        setEmailUsuarioContexto(data.email)
        setSenhaUsuarioContexto(data.senha)
        setNomeUsuarioContexto(data.nome)

        setModalMensagem(`Bem vindo ${data.nome}!`)   // Altera mensagem do modal, fazendo com que ele apareça
    }

    return(
        <div className={estilos.conteiner}>

            <h1 className={estilos.titulo}>Criar Perfil</h1>

            <form
                className={estilos.formulario}
                onSubmit={handleSubmit(criarPerfil)}                        // Utiliza o schema e o zod resolver para controlar os dados do formulário
            >

                <input
                    {...register('nome')}
                    className={estilos.campo}
                    placeholder='Nome'
                />
                { errors.nome && <p className={estilos.mensagem}>{errors.nome.message}</p> }

                <input
                    {...register('email')}
                    className={estilos.campo}
                    placeholder='E-mail'
                />
                { errors.email && <p className={estilos.mensagem}>{errors.email.message}</p> }

                <input
                    {...register('senha')}
                    className={estilos.campo}
                    placeholder='Nova senha'
                    type='password'
                />
                { errors.senha && <p className={estilos.mensagem}>{errors.senha.message}</p> }

                <button className={estilos.botao}>
                    Criar
                </button>

            </form>
                
            <ModalMensagem
                exibir={modalMensagem !== ''}         // Se tiver mensagem a ser exibida, o modal aparece e executa a função ocultar quando clica no botão fechar
                texto={modalMensagem}                 // e navega para página de login
                ocultar={() => {
                    setModalMensagem('')
                    navegacao('/')
                }}
            />

        </div>
    )
}