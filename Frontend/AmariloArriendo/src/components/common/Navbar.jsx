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

const MenuButton = styled.button`
  background: #dc3;
  border: none;
  font-size: 24px;
  cursor: pointer;
  padding: 5px 10px;
  
  &:hover {
    background-color: #f5f5f5;
    border-radius: 4px;
  }
`;

const UserSection = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
`;

const WelcomeText = styled.span`
  color: #333;
  font-weight: 500;
`;

const LogoutButton = styled.button`
  background: #dc3545;
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 4px;
  cursor: pointer;
  
  &:hover {
    background: #c82333;
  }
`;

const Navbar = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <NavbarContainer>
      <MenuButton onClick={toggleSidebar}>☰</MenuButton>
      
      <UserSection>
        {user ? (
          <>
            <WelcomeText>Bienvenido, {user.nombre || user.email}</WelcomeText>
            <LogoutButton onClick={handleLogout}>Cerrar sesión</LogoutButton>
          </>
        ) : (
          <WelcomeText>Bienvenido, invitado</WelcomeText>
        )}
      </UserSection>
    </NavbarContainer>
  );
};

export default Navbar;