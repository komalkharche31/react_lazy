import React, { useState,Suspense } from 'react'
import './App.css'
//import LazyLoading from './LazyLoading';
const Lazy  = React.lazy(()=>{
  return (import('./LazyLoading'))
})
function App() {

  return (
    <>
      <h3>React Lazy Loading</h3>
      <Suspense fallback={<div style={{textAlign:"center" , color:"#fff"}}>Loding Data</div>}>
       <Lazy/>
      </Suspense>
     
    </>
  )
}

export default App
