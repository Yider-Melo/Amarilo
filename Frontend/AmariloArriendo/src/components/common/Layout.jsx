import { useState } from 'react';
import styled from 'styled-components';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { useAuth } from '../../context/AuthContex';

const LayoutContainer = styled.div`
  display: flex;
  min-height: 100vh;
`;

const MainContent = styled.div`
  flex: 1;
  padding: 20px;
  margin-left: ${({ isSidebarOpen }) => (isSidebarOpen ? '250px' : '0')};
  transition: margin-left 0.3s ease;
`;

const Layout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { user } = useAuth();

  return (
    <LayoutContainer>
      <Sidebar 
        isOpen={isSidebarOpen} 
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        user={user} // Pasar user al Sidebar
      />
      <MainContent isSidebarOpen={isSidebarOpen}>
        <Navbar 
          toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
          user={user} // Pasar user al Navbar
        />
        {children}
      </MainContent>
    </LayoutContainer>
  );
};

export default Layout;