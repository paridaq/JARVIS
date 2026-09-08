
import './App.css'
import Navbar from './navbar/Nav'
import Chat from './sidebar/Chat'
import Home from './home/Home'
import { Route, Routes } from 'react-router'
import ExperimentBox from './box/ExperimentBox'

function App() {

  return (
    <>
      <Navbar/>
      <Chat/>

      <main style={{ marginLeft: '25vw', marginTop: '60px', padding: 20 }}>
        <Home />
        <Routes>
           <Route path="/ex" element={<ExperimentBox />} />
           
        </Routes>
      </main>
    </>
  )
}

export default App
