import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "../context/AuthContex";
import Layout from "../components/common/Layout";
import Home from "../pages/Home";
import Login from "../pages/auth/Login";
import Register from "../pages/Auth/Register";
import Propiedades from "../pages/propiedades/Propiedades";
import PropiedadDetail from "../pages/propiedades/PropiedadDetail";
import Contratos from "../pages/contratos/Contratos";
import Solicitudes from "../pages/solicitudes/Solicitudes";
import Documentos from "../pages/documento/Documento";
import PrivateRoute from "../components/common/PrivateRoute";
import NotFound from "../pages/NotFound";

function App() {
  return (
    <Router>
      <AuthProvider>
        <Layout>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/propiedades" element={<Propiedades />} />
            <Route path="/propiedades/:id" element={<PropiedadDetail />} />

            <Route element={<PrivateRoute />}>
              <Route path="/" element={<Home />} />
              <Route path="/contratos" element={<Contratos />} />
              <Route path="/solicitudes" element={<Solicitudes />} />
              <Route path="/documentos" element={<Documentos />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </AuthProvider>
    </Router>
  );
}

export default App;