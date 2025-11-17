import './App.css';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './components/Home';
import Register from './features/auth/Register';
import Login from './features/auth/Login';
import GamesList from './features/games/GamesList';
import AddGame from './features/games/AddGame';
import Basket from './features/basket/Basket';

function App() {
  return (

    <div className="App">
      <Router>
        <Routes>
          <Route path='/' element={<Layout />}>
            <Route index element={<Home></Home>}></Route>
            <Route path='games' element={<GamesList></GamesList>}></Route>
            <Route path='basket' element={<Basket></Basket>}></Route>
            <Route path='register' element={<Register></Register>}></Route>
            <Route path='login' element={<Login></Login>}></Route>
            <Route path='addGame' element={<AddGame></AddGame>}></Route>
          </Route>
        </Routes>
      </Router>
    </div>
  );
}

export default App;



