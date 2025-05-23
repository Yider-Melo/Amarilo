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

  &:hover {
    background: #555;
  }

  &.active {
    background: #007bff;
  }
`;

const Sidebar = ({ isOpen, toggleSidebar }) => {
  return (
    <SidebarContainer isOpen={isOpen}>
      <SidebarLink to="/" onClick={toggleSidebar}>Inicio</SidebarLink>
      <SidebarLink to="/Register" onClick={toggleSidebar}>Registrarse</SidebarLink>
      <SidebarLink to="/propiedades" onClick={toggleSidebar}>Propiedades</SidebarLink>
      <SidebarLink to="/contratos" onClick={toggleSidebar}>Contratos</SidebarLink>
      <SidebarLink to="/solicitudes" onClick={toggleSidebar}>Solicitudes</SidebarLink>
      <SidebarLink to="/documentos" onClick={toggleSidebar}>Documentos</SidebarLink>
    </SidebarContainer>
  );
};

export default Sidebar;