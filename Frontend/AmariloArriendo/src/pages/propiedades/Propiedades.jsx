import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { getPropiedades } from '../../Services/Propiedad.service';
import PropiedadCard from '../propiedades/PropiedadCard';

const PropiedadesContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  padding: 20px 0;
`;

const Propiedades = () => {
  const [propiedades, setPropiedades] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPropiedades = async () => {
      try {
        const data = await getPropiedades();
        setPropiedades(data);
      } catch (error) {
        console.error('Error fetching propiedades:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPropiedades();
  }, []);

  if (loading) return <div>Cargando propiedades...</div>;

  return (
    <div>
      <h1>Propiedades</h1>
      <PropiedadesContainer>
        {propiedades.map(propiedad => (
          <PropiedadCard key={propiedad.propiedad_id} propiedad={propiedad} />
        ))}
      </PropiedadesContainer>
    </div>
  );
};

export default Propiedades;