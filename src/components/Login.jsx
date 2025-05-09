import React from 'react'
import { UseContext } from '../context/context'

const Login = () => {
    const {name} = UseContext();
  return (
    <section>
        <div className="container">
{name}kldfs
        </div>
    </section>
  )
}

export default Login