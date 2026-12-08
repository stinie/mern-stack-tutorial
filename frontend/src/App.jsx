import { BrowserRouter, Routes, Route } from 'react-router';
import './App.css';

// Pages & Components
import Home from './pages/Home';
import Navbar from './components/Navbar';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        {/* Keep Navbar inside BrowserRouter because it uses React Router's Link component. */}
        <Navbar />
        <div className="pages">
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
