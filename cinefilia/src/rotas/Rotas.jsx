import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Login } from '../paginas/Login'
import { Fundamentos } from '../paginas/Fundamentos'
import { Principal } from '../componentes/layout/Principal'
import { Inicial } from '../paginas/Inicial'
import { ListaFilmes } from '../paginas/ListaFilmes'
import { ListaAvaliacoes } from '../paginas/ListaAvaliacoes'
import { Perfil } from '../paginas/Perfil'
import { NovoUsuario } from '../paginas/NovoUsuario'  //Importado NovoUsuario


export function Rotas(){
    return(
        <BrowserRouter>    
            <Routes>

                <Route path='/' element={ <Login /> } />
                <Route path='fundamentos' element={ <Fundamentos /> } />    
                <Route path='novoUsuario' element={ <NovoUsuario /> } />                {/*Foi adicionado a página NovoUsuario nas rotas*/}        
                <Route path='principal' element={ <Principal /> } >
                    <Route index element={ <Inicial /> } />
                    <Route path='filmes' element={ <ListaFilmes /> } />
                    <Route path='avaliacoes' element={ <ListaAvaliacoes /> } />
                    <Route path='perfil' element={ <Perfil /> } />
                </Route>

            </Routes>
        </BrowserRouter>
    )
}
