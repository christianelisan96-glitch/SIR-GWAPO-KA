import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import {BrowserRouter, Routes, Route} from "react-router";
import Alert from "./pages/Alert";
import Patient from "./pages/Patient";
import Vitalscategory from "./pages/VitalsCategory";
import Healthrecord from "./pages/HealthRecord";
import Menu from "./components/Menu"
import Home from "./pages/Home"

function App() {
  

  return (
    <div className="App-content">
    <BrowserRouter>
    <Menu/>
    <Routes>
      <Route path="/" element= {<Home/>}/>
      <Route path="/alert" element= {<Alert/>}/>
      <Route path="/patient" element= {<Patient/>}/>
      <Route path="/vitalscategory" element= {<Vitalscategory/>}/>
      <Route path="/healthrecord" element= {<Healthrecord/>}/>
    </Routes>
    </BrowserRouter>
    </div>
  
  );
}

export default App