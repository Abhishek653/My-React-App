import React, {useState} from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Home from './components/Home'
import Textform from './components/Textform';
import About from './components/About';
// import Alert from './components/Alert';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';



function App() {
  const [mode, setMode] = useState('light');
  // const [alert, setAlert] = useState(null);

  // const showAlert = (message, type)=> {
  //       setAlert({
  //         msg: message,
  //         type: type
  //       })
  // }
  
  const togglemode = ()=> {
    if(mode === 'dark'){
       setMode('light');
       document.body.style.backgroundColor = 'white';
      //  showAlert("Dark mode has been Enabled", "Success");
      }
      else{
        setMode('dark');
        document.body.style.backgroundColor = '#121212';
        // showAlert("Light mode has been Enabled", "Success");
    }
  }

  return (
          <>
        <Router>
          <Navbar logo="React" mode={mode} togglemode={togglemode}/>
          {/* <Alert alert={alert}/> */}
   <div className="container">

      <Routes>
   <Route path="/home" element={<Home mode={mode} />} />         
  <Route path="/textutils" element={<Textform mode={mode} heading="Enter the Text to analyze below" />} />
  <Route path="/about" element={<About mode={mode} />} />
</Routes>

      
      </div>
</Router>
</>
        );
}

export default App;
