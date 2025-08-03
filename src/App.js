import './App.css';
import {
  BrowserRouter as Router,
  Route,
  Routes
} from "react-router-dom";

import About from './component/about';
import Navbars from './component/Navbar';
import Login from './component/Login';
import Signup from './component/Signup';
import Addtodo from './component/addtodo';
import Featchtodo from './component/featchtodo';

import Todocontext from './context/todo/Todocontext';

function App() {
  return (
    
    <Todocontext>
      <Router>
        <Navbars/>
        <div className='container'>

            <Routes>

              <Route path="/about" element=
              {
                <>
                  <About/>
                </>
              } />

            </Routes>

            <Routes>

              <Route path="/featchtodo" element=
              {
                <>
                  <Featchtodo/>
                </>
              } />

            </Routes>

            <Routes>

              <Route path="/login" element=
              {
                <>
                  <Login/>
                </>
              } />

            </Routes>

            <Routes>

              <Route path="/signup" element=
              {
                <>
                  <Signup/>
                </>
              } />

            </Routes>

            <Routes>

              <Route path="/addtodo" element=
              {
                <>
                  <Addtodo/>
                </>
              } />

            </Routes>
            
        </div>  
      </Router>
    </Todocontext>

  );
}

export default App;
