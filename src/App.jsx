import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import './App.css';

import Student from './components/Student.jsx';
import ProCom from './components/ProCom.jsx';
import ConditionalCom from './components/ConditionalCom.jsx';
import TwowayBind from './components/TwowayBind.jsx';
import LocalStorage from './components/LocalStorage.jsx';
import Apiinteg from "./components/Apiinteg.jsx";

function App() {
  return (
    <BrowserRouter>
      <div>
        <nav>
          <Link to="/student">Student || </Link>
          <Link to="/pro">ProCom || </Link>
          <Link to="/Conditional">Conditional || </Link>
          <Link to="/LocalStorage">LocalStorage || </Link>
          <Link to="/TwoWayBind">TwoWayBind || </Link>
          <Link to="/Apiinteg">Apiinteg</Link>
        </nav>

        <Routes>
          <Route path="/student" element={<Student />} />

          <Route
            path="/pro"
            element={<ProCom name="sdertf" desc="abaced" />}
          />

          <Route path="/Conditional" element={<ConditionalCom />} />

          <Route path="/LocalStorage" element={<LocalStorage />} />

          <Route path="/TwoWayBind" element={<TwowayBind />} />

          <Route path="/Apiinteg" element={<Apiinteg />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;