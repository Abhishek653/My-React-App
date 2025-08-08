import React from 'react'


function Home() {
    const imgStyle = {
        width: '100%',
        height: '100vh',

    }
  return (
    <>
    <div className="container">
        <img src='https://images.unsplash.com/photo-1754384078097-151de4e3f06b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' alt="Home-IMG"
        style={imgStyle} />
    </div>

    </>
  )
}

export default Home
