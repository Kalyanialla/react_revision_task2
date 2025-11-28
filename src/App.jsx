import React, { useState } from 'react'
import { RegisterForm } from './RegisterForm'

export const App = () => {
  const[formstate,setformstate]=useState([])
  const handleusers=()=>{

  }
  return (
    <div>


<RegisterForm onSubmit={handleusers}></RegisterForm>

    </div>
  )
}
