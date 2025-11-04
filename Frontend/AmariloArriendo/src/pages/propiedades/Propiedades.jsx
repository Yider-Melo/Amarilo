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

const FiltroContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 15px;
  background-color: #f5f5f5;
  padding: 15px 20px;
  border-radius: 10px;
  margin-bottom: 20px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
`;


const Input = styled.input`
  padding: 10px;
  width: 150px;
  border: 1px solid #ccc;
  border-radius: 8px;
  outline: none;
  font-size: 14px;
  transition: all 0.2s ease;
  &:focus {
    border-color: #007bff;
    box-shadow: 0 0 5px rgba(0,123,255,0.3);
  }
`;


const Propiedades = () => {
  const [propiedades, setPropiedades] = useState([]);
  const [loading, setLoading] = useState(true);

  const [precioMin, setPrecioMin] = useState('');
  const [precioMax, setPrecioMax] = useState('');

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

  const propiedadesFiltradas = propiedades.filter(prop => {
    const precio = prop.precio_mensual;
    const min = precioMin ? Number(precioMin) : 0;
    const max = precioMax ? Number(precioMax) : Infinity;
    return precio >= min && precio <= max;
  });

  return (
    <div>
      <h1>Propiedades</h1>
      <FiltroContainer>
        <label>Precio mínimo:</label>
        <Input
          type="number"
          placeholder="Ej: 500000"
          value={precioMin}
          onChange={(e) => setPrecioMin(e.target.value)}
        />
        <label>Precio máximo:</label>
        <Input
          type="number"
          placeholder="Ej: 2000000"
          value={precioMax}
          onChange={(e) => setPrecioMax(e.target.value)}
        />
      </FiltroContainer>

      <PropiedadesContainer>
        {propiedadesFiltradas.length > 0 ? (
          propiedadesFiltradas.map(propiedad => (
            <PropiedadCard key={propiedad.propiedad_id} propiedad={propiedad} />
          ))
        ) : (
          <p>No se encontraron propiedades en ese rango de precio.</p>
        )}
      </PropiedadesContainer>
    </div>
  );
};

export default Propiedades;
