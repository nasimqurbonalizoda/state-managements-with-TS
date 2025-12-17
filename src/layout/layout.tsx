import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div>
        <div style={{display:"flex",gap:"10px"}}>
        <Link to="/">AsyncRedux</Link>
        <Link to="/asyncZustand">AsyncZustand</Link>
        <Link to="/asyncJotai">AsyncJotai</Link>
        <Link to="/asyncMobx">asyncMobx</Link>
        </div>
      <Outlet/>
    </div>
  )
}

export default Layout
