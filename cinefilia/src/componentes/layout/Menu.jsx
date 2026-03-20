import estilos from './Menu.module.css'
import { useContext } from 'react'
import { Link, useLocation } from'react-router-dom'
import { LayoutContexto } from '../../contextos/LayoutContexto'
import { MdMenu, MdMenuOpen, MdLocalMovies, MdDoneAll, MdPerson, MdLogout } from 'react-icons/md'
import { FaHome } from 'react-icons/fa'

export function Menu(){

    const location = useLocation()

    const { menuAbertoContexto, setMenuAbertoContexto } = useContext(LayoutContexto)

    const controlarMenu = () => setMenuAbertoContexto(!menuAbertoContexto)

    return(
        <aside
            className={estilos.conteiner}
            style={{ width: menuAbertoContexto ? '175px' : '70px' }}
        >
            <button
                className={estilos.botaoMenu}
                onClick={controlarMenu}
            >
                { menuAbertoContexto ? <MdMenuOpen size={32} /> : <MdMenu size={32} /> }
            </button>

            <nav 
                className={estilos.itemConteiner}
            >

                <Link
                    className={estilos.item}
                    style={{
                        color: location.pathname === '/principal' 
                               ? 'var(--cor-primaria-clara)' 
                               : 'var(--cor-secundaria-clara)'
                    }}
                    to='/principal'               
                >
                    <FaHome 
                        size={28}
                    />
                    {menuAbertoContexto && <span className={estilos.rotulo}>Inicial</span>}              
                </Link>

                <Link
                    className={estilos.item}
                    style={{
                        color: location.pathname === '/principal/filmes' 
                               ? 'var(--cor-primaria-clara)' 
                               : 'var(--cor-secundaria-clara)'
                    }}
                    to='filmes'               
                >
                    <MdLocalMovies 
                        size={28}
                    />
                    {menuAbertoContexto && <span className={estilos.rotulo}>Filme</span>}              
                </Link>

                <Link
                    className={estilos.item}
                    style={{
                        color: location.pathname === '/principal/avaliacoes' 
                               ? 'var(--cor-primaria-clara)' 
                               : 'var(--cor-secundaria-clara)'
                    }}
                    to='avaliacoes'               
                >
                    <MdDoneAll 
                        size={28}
                    />
                    {menuAbertoContexto && <span className={estilos.rotulo}>Avaliações</span>}              
                </Link>

                <Link
                    className={estilos.item}
                    style={{
                        color: location.pathname === '/principal/perfil' 
                               ? 'var(--cor-primaria-clara)' 
                               : 'var(--cor-secundaria-clara)'
                    }}
                    to='perfil'               
                >
                    <MdPerson 
                        size={28}
                    />
                    {menuAbertoContexto && <span className={estilos.rotulo}>Perfil</span>}              
                </Link>                

                <Link
                    className={estilos.item}
                    to='/'               
                >
                    <MdLogout 
                        size={28}
                        color='var(--cor-secundaria-clara)'
                    />
                    {menuAbertoContexto && <span className={estilos.rotulo}>Sair</span>}              
                </Link>

            </nav>
        </aside>
    )
}