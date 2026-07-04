import React from 'react'
import {Routes,Route}from "react-router";
import Layout from './Components/Layout';
import Dashboard from './Components/Dashboard';
import CoinDetails from './Components/CoinDetails';
import Notfound from './Components/Notfound';
function App() {
  return (
<>

<Routes>
  <Route path='/' element={<Layout/>}>

   <Route index element={<Dashboard/>}/>
    <Route 
    path='coin/:id'
    element={<CoinDetails/>}/>
    </Route>
    <Route path='*' element={<Notfound/>}/>
</Routes>

</>  
)
}

export default App