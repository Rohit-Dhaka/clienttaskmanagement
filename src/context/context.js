const { createContext, useContext } = require("react");



export const Mycontext = createContext(null)


export const ContextProvider = ({children}) =>{
    const name = "rohit"
    return(
        <ContextProvider.provider  value={{name}}>
            {children}
        </ContextProvider.provider>
    )
}

export const UseContext = () => useContext(Mycontext)