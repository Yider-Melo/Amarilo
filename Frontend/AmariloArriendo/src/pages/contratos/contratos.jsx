import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { getContratos } from '../../Services/contrato.service';
import ContratoCard from '../contratos/ContratoCard';

const ContratosContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  padding: 20px 0;
`;

const Contratos = () => {
  const [contratos, setContratos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContratos = async () => {
      try {
        const data = await getContratos();
        setContratos(data);
      } catch (error) {
        console.error('Error fetching contratos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchContratos();
  }, []);

  if (loading) return <div>Cargando contratos...</div>;

  return (
    <div>
      <h1>Contratos</h1>
      <ContratosContainer>
        {contratos.map(contrato => (
          <ContratoCard key={contrato.contrato_id} contrato={contrato} />
        ))}
      </ContratosContainer>
    </div>
  );
};

export default Contratos;