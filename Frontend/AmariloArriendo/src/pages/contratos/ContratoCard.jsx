import styled from 'styled-components';

const Card = styled.div`
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
`;

const Code = styled.p`
  font-weight: bold;
  margin: 0 0 5px 0;
`;

const DateRange = styled.p`
  color: #666;
  margin: 5px 0;
`;

const Status = styled.span`
  display: inline-block;
  padding: 3px 8px;
  border-radius: 4px;
  background: ${props => 
    props.status === 'Vigente' ? '#28a745' : 
    props.status === 'Terminado' ? '#6c757d' : '#dc3545'};
  color: white;
  font-size: 0.8rem;
`;

const ContratoCard = ({ contrato }) => {
  return (
    <Card>
      <Code>Código: {contrato.codigo_contrato}</Code>
      <DateRange>
        {new Date(contrato.fecha_inicio).toLocaleDateString()} - {new Date(contrato.fecha_fin).toLocaleDateString()}
      </DateRange>
      <Status status={contrato.estado}>{contrato.estado}</Status>
      <p>
        {contrato.firma_inquilino && contrato.firma_propietario ? 
          'Firmado por ambas partes' : 
          'Pendiente de firma'}
      </p>
    </Card>
  );
};

export default ContratoCard;