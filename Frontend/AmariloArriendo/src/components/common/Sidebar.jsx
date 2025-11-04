import styled from 'styled-components';
import { NavLink } from 'react-router-dom';

const SidebarContainer = styled.div`
  width: ${({ isOpen }) => (isOpen ? '250px' : '0')};
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  background: #333;
  color: white;
  overflow-x: hidden;
  transition: width 0.3s ease;
  z-index: 1000;
`;

const SidebarLink = styled(NavLink)`
  display: block;
  padding: 15px;
  color: white;
  text-decoration: none;
  transition: background 0.3s;
  white-space: nowrap;

  &:hover {
    background: #555;
  }

  &.active {
    background: #007bff;
  }
`;

const UserInfo = styled.div`
  padding: 15px;
  border-top: 1px solid #555;
  margin-top: 10px;
  color: #ccc;
  font-size: 14px;
`;

const Sidebar = ({ isOpen, toggleSidebar, user }) => {
  return (
    <SidebarContainer isOpen={isOpen}>
      {/* Opciones que siempre se muestran */}
      <SidebarLink to="/" onClick={toggleSidebar}>Home</SidebarLink>
      <SidebarLink to="/propiedades" onClick={toggleSidebar}>Propiedades</SidebarLink>

      {/* Opciones solo para usuarios NO logueados */}
      {!user && (
        <>
          <SidebarLink to="/login" onClick={toggleSidebar}>Iniciar Sesión</SidebarLink>
          <SidebarLink to="/register" onClick={toggleSidebar}>Registrarse</SidebarLink>
        </>
      )}

      {/* Opciones solo para usuarios logueados */}
      {user && (
        <>
          <SidebarLink to="/contratos" onClick={toggleSidebar}>Contratos</SidebarLink>
          <SidebarLink to="/solicitudes" onClick={toggleSidebar}>Solicitudes</SidebarLink>
          <SidebarLink to="/documentos" onClick={toggleSidebar}>Documentos</SidebarLink>

        </>
      )}
    </SidebarContainer>
  );
};

export default Sidebar;