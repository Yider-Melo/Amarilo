import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { getSolicitudes } from '../../Services/solicitudservice';
import SolicitudCard from '../solicitudes/SolicitudCard';

const SolicitudesContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  padding: 20px 0;
`;

const Solicitudes = () => {
  const [solicitudes, setSolicitudes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSolicitudes = async () => {
      try {
        const data = await getSolicitudes();
        setSolicitudes(data);
      } catch (error) {
        console.error('Error fetching solicitudes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSolicitudes();
  }, []);

  if (loading) return <div>Cargando solicitudes...</div>;

  return (
    <div>
      <h1>Solicitudes de Arriendo</h1>
      <SolicitudesContainer>
        {solicitudes.map(solicitud => (
          <SolicitudCard key={solicitud.solicitud_id} solicitud={solicitud} />
        ))}
      </SolicitudesContainer>
    </div>
  );
};

export default Solicitudes;