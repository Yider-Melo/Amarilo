import styled from 'styled-components';

const Card = styled.div`
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
`;

const Status = styled.span`
  display: inline-block;
  padding: 3px 8px;
  border-radius: 4px;
  background: ${props => 
    props.status === 'Aprobada' ? '#28a745' : 
    props.status === 'Rechazada' ? '#dc3545' : '#ffc107'};
  color: white;
  font-size: 0.8rem;
`;

const SolicitudCard = ({ solicitud }) => {
  return (
    <Card>
      <Status status={solicitud.estado}>{solicitud.estado}</Status>
      <p>Fecha: {new Date(solicitud.fecha_solicitud).toLocaleDateString()}</p>
      {solicitud.mensaje && <p>Mensaje: {solicitud.mensaje}</p>}
    </Card>
  );
};

export default SolicitudCard;