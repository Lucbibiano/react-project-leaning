import { BrowserRouter, Routes, Route } from "react-router-dom";
import Filme from "../pages/Filme";
import Home from "../pages/Home";
import Header from "../components/Header";
import Erro from "../pages/Erro";
import Favoritos from "../pages/Favoritos";
import Form from "../pages/Form";
import Admin from "../pages/Admin";
import Private from "./Private";

function RoutesApp() {
  return (
    <BrowserRouter>
    <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/filme/:id" element={<Filme />} />
        <Route path="/favoritos" element={<Favoritos/>}/>
        <Route path="/login" element={<Form/>}/>
        <Route path="/admin" element={<Private> <Admin/> </Private>}/>

        <Route path="*" element={<Erro />} />
      </Routes>
    </BrowserRouter>
  );
}

export default RoutesApp;
