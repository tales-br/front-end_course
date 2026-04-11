import Register from "../src/pages/Register";
import Login from "../src/pages/Login";
import Tasks from "../src/pages/Tasks";

import { BrowserRouter, Routes, Route,  Navigate} from "react-router-dom";

export default function App()
{
  return(
    <BrowserRouter>
      <Routes>
        {/* Se cair na raiz, é redirecionado para a página principal */}
        <Route path="/" element={<Navigate to={"/login"} replace/>}/>
        
        {/* Rotas */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/tasks" element={<Tasks />} />
      </Routes>
    </BrowserRouter>
  );
}