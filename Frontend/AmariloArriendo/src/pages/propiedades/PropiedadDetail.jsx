import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import { getPropiedadById } from '../../Services/Propiedad.service';
const PropiedadDetailContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
`;

const PropiedadDetail = () => {
  const { id } = useParams();
  const [propiedad, setPropiedad] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPropiedad = async () => {
      try {
        const data = await getPropiedadById(id);
        setPropiedad(data);
      } catch (error) {
        console.error('Error fetching propiedad:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPropiedad();
  }, [id]);

  if (loading) return <div>Cargando propiedad...</div>;
  if (!propiedad) return <div>Propiedad no encontrada</div>;

  return (
    <PropiedadDetailContainer>
      <h1>{propiedad.titulo}</h1>
      <p><strong>Dirección:</strong> {propiedad.direccion}</p>
      <p><strong>Precio mensual:</strong> ${propiedad.precio_mensual}</p>
      <p><strong>Disponibilidad:</strong> {propiedad.disponibilidad}</p>
      <p><strong>Fecha de publicación:</strong> {new Date(propiedad.fecha_publicacion).toLocaleDateString()}</p>
    </PropiedadDetailContainer>
  );
};

export default PropiedadDetail;