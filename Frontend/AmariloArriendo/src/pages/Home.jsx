import styled from 'styled-components';

const HomeContainer = styled.div`
  padding: 20px;
`;

const Home = () => {
  return (
    <HomeContainer>
      <h1>Bienvenido al Sistema de Arriendos</h1>
      <p>Gestiona propiedades, contratos y solicitudes de arriendo en un solo lugar.</p>
    </HomeContainer>
  );
};

export default Home;