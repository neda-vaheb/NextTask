"use client"

import { useEffect, useState } from "react"

function UseTheme() {
    const [theme , setTheme] =useState<"light"|"dark">("light")
    useEffect(()=>{
        document.documentElement.classList.toggle("dark",theme==="dark")
    },[theme])
 const toggelTheme = ()=> setTheme(theme === "light" ? 'dark' : "light")
 return {toggelTheme , theme}
}

export default UseTheme;
