import estilos from './Perfil.module.css'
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
        .email({message: 'Informe um e-mail válido.'}),

    senha: z.string()
        .min(6, {message: 'A senha precisa ter no mínimo 6 caracteres.'})
})

export function Perfil(){

    const [modalMensagem, setModalMensagem] = useState('')

    const { setEmailUsuarioContexto } = useContext(LayoutContexto)
    const { setSenhaUsuarioContexto } = useContext(LayoutContexto)      // pega a função de alterar os dados do usuário da página contexto
    const { setNomeUsuarioContexto } = useContext(LayoutContexto)

    const { register, handleSubmit, formState:{errors} } = useForm({
        resolver: zodResolver(perfilSchema)
    })

    const navegacao = useNavigate()

    const atualizarPerfil = (data) => {

        setEmailUsuarioContexto(data.email)
        setSenhaUsuarioContexto(data.senha)                                 // Altera os dados do usuário
        setNomeUsuarioContexto(data.nome)

        setModalMensagem("Perfil atualizado com sucesso!")

    }

    return(
        <div className={estilos.conteiner}>

            <h1 className={estilos.titulo}>Editar Perfil</h1>

            <form
                className={estilos.formulario}
                onSubmit={handleSubmit(atualizarPerfil)}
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
                    Salvar alterações
                </button>

            </form>
                
            <ModalMensagem
                exibir={modalMensagem !== ''}
                texto={modalMensagem}                  // Se tiver mensagem a ser exibida, o modal aparece e executa a função ocultar quando clica no botão fechar
                ocultar={() => {                       // e navega pra página principal
                    setModalMensagem('')
                    navegacao('/principal')
                }}
            />

        </div>
    )
}