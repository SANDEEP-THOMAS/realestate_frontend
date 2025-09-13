import "./App.css";
import Navbar from "./components/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Addproperty from "./pages/Addproperty";
// import EditProperty from './pages/EditProperty'
import Auth from "./pages/Auth";
import Login from "./pages/Login";
import AddProperty from "./pages/Addproperty";
import Allproperty from "./pages/Allproperty";
import Viewproperty from "./pages/Viewproperty";
import Myproperties from "./pages/Myproperties";
import Adminproperties from "./admin/pages/Adminproperties";
import Adminusers from "./admin/pages/Adminusers";
import Admindashboard from "./admin/pages/Admindashboard";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<Addproperty />} />
        {/* <Route path="/edit/1" element={<EditProperty />} /> */}
        <Route path="/register" element={<Auth />} />
        <Route path="/login" element={<Login />} />
        <Route path="/all-properties" element={<Allproperty />} />
        <Route path="/view-property/:id" element={<Viewproperty />} />
        <Route path="/add-property" element={<AddProperty />} />
        <Route path="/my-properties" element={<Myproperties />} />
        {/* <Route path="/edit-property/:id" element={<EditProperty />} /> */}

        {/* admin */}
       <Route path="/admin/dashboard" element={<Admindashboard />} />
        <Route path="/admin/properties" element={<Adminproperties />} />
        <Route path="/admin/users" element={<Adminusers />} />
      </Routes>
    </>
  );
}

export default App;
