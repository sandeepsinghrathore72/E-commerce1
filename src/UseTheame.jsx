import React, { useEffect, useState } from 'react'

const UseTheame = () => {
  const [theame, setTheame] = useState("white")
  useEffect(() => {
    setTheame(JSON.parse(localStorage.getItem("theamecolor")))
  }, [theame])
  const toggle =  () => {
    // const color = (theame === "white" ? "black" : "white")
    // setTheame(color)
     setTheame((theame === "white" ? "black" : "white")) 
  localStorage.setItem("theamecolor", JSON.stringify(theame))

  }
  return {
    theame, toggle
  }
}

export default UseTheame
