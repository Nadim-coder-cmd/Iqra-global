import {Home} from "./pages/home";
import {Registration} from "./pages/registration";
import {Courses} from "./pages/home";
import {Maktab} from './pages/home';
import {Arabic} from './pages/home';
import {Fiqh} from './pages/home';
import {About} from './pages/home'
import {StudentPortal} from "./pages/student-portal";
import {
  MaktabOnlineDetails,
  ArabicIDetails,
  ArabicIIDetails,
  FiqhIDetails,
  FiqhIIDetails,
} from "./pages/program-details";


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ScrollToTop } from "./components/scroll-to-top";


export function App() {
  return(
  <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home/>} />
         <Route path="/about" element={<About/>} />
         <Route path="/courses" element={<Courses/>} />
        <Route path="/maktab" element={<Maktab/>} />
        <Route path="/arabic" element={<Arabic/>} />
        <Route path="/fiqh" element={<Fiqh/>} />
        <Route path="/registration" element={<Registration/>} />
        <Route path="/sign-in" element={<StudentPortal/>} />
        <Route path="/maktab-online" element={<MaktabOnlineDetails/>} />
        <Route path="/arabic-1" element={<ArabicIDetails/>} />
        <Route path="/arabic-2" element={<ArabicIIDetails/>} />
        <Route path="/fiqh-1" element={<FiqhIDetails/>} />
        <Route path="/fiqh-2" element={<FiqhIIDetails/>} />
        
      </Routes>
    </Router>
);

}

export default App;


