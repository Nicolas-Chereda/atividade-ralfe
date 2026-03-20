import { createContext, useState } from 'react'

export const LayoutContexto = createContext()

export function LayoutProvider({ children }) {

  const [menuAbertoContexto, setMenuAbertoContexto] = useState(false)
  const [emailUsuarioContexto, setEmailUsuarioContexto] = useState('')
  const [senhaUsuarioContexto, setSenhaUsuarioContexto] = useState('')
  const [nomeUsuarioContexto, setNomeUsuarioContexto] = useState('')


  return (
    <LayoutContexto.Provider value={{ menuAbertoContexto, 
                                      setMenuAbertoContexto,
                                      emailUsuarioContexto,
                                      setEmailUsuarioContexto, 
                                      senhaUsuarioContexto,
                                      setSenhaUsuarioContexto,
                                      nomeUsuarioContexto,
                                      setNomeUsuarioContexto}}>
      {children}
    </LayoutContexto.Provider>
  )
}
