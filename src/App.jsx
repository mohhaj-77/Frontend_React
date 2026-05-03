import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import E2_Tickets from './component/E2_Tickets';
import Economic from './component/Economic';
import Footer from './component/Footer';
import Navbars from './component/navbar'; // تأكد من اسم الملف: navbar.jsx أم Navbars.jsx ؟
import Policy from './component/Policy';
import Home from './pages/Home';

import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

function App() {
  return (
    <div className='all'>
      <Router>
        {/* Navbar يبقى ثابت */}
        <Navbars />

        {/* هذا المكان للصفحات المتغيرة حسب المسار */}
        <div style={{ padding: 20 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/E2_Tickets" element={<E2_Tickets />} />
            <Route path="/economic" element={<Economic />} />
            <Route path="/Policy" element={<Policy />} />


            {/* أضف Routes أخرى حسب الحاجة */}
          </Routes>
        </div>

        {/* Footer ثابت في أسفل الصفحة */}
        <Footer />
      </Router>
    </div>
  );
}

export default App;
