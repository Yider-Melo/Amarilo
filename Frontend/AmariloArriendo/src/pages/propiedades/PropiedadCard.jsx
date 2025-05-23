import styled from 'styled-components';
import { Link } from 'react-router-dom';

const Card = styled.div`
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  }
`;

const Title = styled.h3`
  margin: 0 0 10px 0;
`;

const Price = styled.p`
  font-size: 1.2rem;
  font-weight: bold;
  color: #007bff;
  margin: 5px 0;
`;

const Status = styled.span`
  display: inline-block;
  padding: 3px 8px;
  border-radius: 4px;
  background: ${props => 
    props.status === 'Disponible' ? '#28a745' : 
    props.status === 'No Disponible' ? '#dc3545' : '#ffc107'};
  color: white;
  font-size: 0.8rem;
`;

const PropiedadCard = ({ propiedad }) => {
  return (
    <Card>
      <Title>{propiedad.titulo}</Title>
      <p>{propiedad.direccion}</p>
      <Price>${propiedad.precio_mensual}/mes</Price>
      <Status status={propiedad.disponibilidad}>{propiedad.disponibilidad}</Status>
      <div style={{ marginTop: '15px' }}>
        <Link to={`/propiedades/${propiedad.propiedad_id}`}>Ver detalles</Link>
      </div>
    </Card>
  );
};

export default PropiedadCard;