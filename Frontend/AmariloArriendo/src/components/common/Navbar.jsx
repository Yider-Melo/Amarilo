import styled from 'styled-components';
import { useAuth } from '../../context/AuthContex';

const NavbarContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
  margin-bottom: 20px;
  border-bottom: 1px solid #eee;
`;

const Navbar = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();

  return (
    <NavbarContainer>
      <button onClick={toggleSidebar}>☰</button>
      <div>
        {user && (
          <>
            <span>Bienvenido, {user.nombre}</span>
            <button onClick={logout}>Cerrar sesión</button>
          </>
        )}
      </div>
    </NavbarContainer>
  );
};

export default Navbar;