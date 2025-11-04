// src/pages/Home.jsx
import React from 'react';
import styled from 'styled-components';
import Carrusel from '../components/Carrusel/Carrusel';

const HomeContainer = styled.div`
  padding: 0;
`;

const ContentSection = styled.div`
  padding: 60px 20px;
  text-align: center;
  background: #f8f9fa;
`;

const Home = () => {
  return (
    <HomeContainer>
      <Carrusel />
      <ContentSection>
        <h1>Bienvenido al Sistema de Arriendos Amarilo</h1>
        <p>Gestiona propiedades, contratos y solicitudes de arriendo en un solo lugar.</p>
      </ContentSection>
    </HomeContainer>
  );
};

export default Home;