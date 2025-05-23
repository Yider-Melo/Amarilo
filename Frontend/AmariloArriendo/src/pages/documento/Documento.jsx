import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { getDocumentos } from '../../Services/documento.service';
import DocumentoCard from '../documento/DocumentoCard';

const DocumentosContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  padding: 20px 0;
`;

const Documentos = () => {
  const [documentos, setDocumentos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDocumentos = async () => {
      try {
        const data = await getDocumentos();
        setDocumentos(data);
      } catch (error) {
        console.error('Error fetching documentos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDocumentos();
  }, []);

  if (loading) return <div>Cargando documentos...</div>;

  return (
    <div>
      <h1>Documentos de Verificación</h1>
      <DocumentosContainer>
        {documentos.map(documento => (
          <DocumentoCard key={documento.documento_id} documento={documento} />
        ))}
      </DocumentosContainer>
    </div>
  );
};

export default Documentos;