import styled from 'styled-components';

const Card = styled.div`
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
`;

const Type = styled.p`
  font-weight: bold;
  margin: 0 0 5px 0;
`;

const Number = styled.p`
  color: #666;
  margin: 5px 0;
`;

const Status = styled.span`
  display: inline-block;
  padding: 3px 8px;
  border-radius: 4px;
  background: ${props => 
    props.status === 'Aprobado' ? '#28a745' : 
    props.status === 'Rechazado' ? '#dc3545' : '#ffc107'};
  color: white;
  font-size: 0.8rem;
`;

const DocumentoCard = ({ documento }) => {
  return (
    <Card>
      <Type>Tipo: {documento.tipo_documento}</Type>
      <Number>Número: {documento.numero_documento}</Number>
      <Status status={documento.estado}>{documento.estado}</Status>
    </Card>
  );
};

export default DocumentoCard;