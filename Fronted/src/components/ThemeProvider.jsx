import { Outlet } from 'react-router-dom'
import ThemeContext from '../context/ThemeContext'
import { useEffect, useState } from 'react'
const ThemeProvider = ({children}) =>{
    const [theme,setTheme] = useState(()=>{
        const data = localStorage.getItem("theme")
        return data? data : "dark"
    })
    useEffect(()=>{
        localStorage.setItem("theme",theme)
          if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    },[theme])
    return(
        <ThemeContext.Provider value={{theme,setTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}
export default ThemeProvider