import styled from 'styled-components';

const NotFoundContainer = styled.div`
  text-align: center;
  padding: 50px;
`;

const NotFound = () => {
  return (
    <NotFoundContainer>
      <h1>404 - Página no encontrada</h1>
      <p>La página que estás buscando no existe.</p>
    </NotFoundContainer>
  );
};

export default NotFound;