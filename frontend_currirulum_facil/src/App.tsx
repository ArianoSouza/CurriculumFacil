
import './App.css'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Lading from './pages/Landing';
function App() {


  return (
    <>
      <Router>
        <Routes>
            <Route path="/" element={<Lading/>} />
          </Routes>
      </Router>
    </>
  )
}

export default App
