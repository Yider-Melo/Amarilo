// src/components/Carrusel/Carrusel.jsx
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const CarruselContainer = styled.div`
  width: 100%;
  height: 500px;
  position: relative;
  overflow: hidden;
`;

const Slide = styled.div`
  width: 100%;
  height: 100%;
  position: absolute;
  opacity: ${props => props.active ? 1 : 0};
  transition: opacity 1s ease-in-out;
  background-image: url(${props => props.image});
  background-size: cover;
  background-position: center;
`;

const SlideContent = styled.div`
  position: absolute;
  bottom: 50px;
  left: 50px;
  color: white;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.7);
  
  h2 {
    font-size: 2.5rem;
    margin-bottom: 10px;
  }
  
  p {
    font-size: 1.2rem;
  }
`;

const DotsContainer = styled.div`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 10px;
`;

const Dot = styled.button`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: none;
  background: ${props => props.active ? 'white' : 'rgba(255,255,255,0.5)'};
  cursor: pointer;
`;

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
    title: 'Encuentra tu Hogar Ideal',
    description: 'Las mejores propiedades en arriendo'
  },
  {
    image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
    title: 'Contratos Seguros',
    description: 'Gestión digital y confiable'
  },
  {
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
    title: 'Gestión Integral',
    description: 'Todo en una sola plataforma'
  }
];

const Carrusel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <CarruselContainer>
      {slides.map((slide, index) => (
        <Slide
          key={index}
          active={index === currentSlide}
          image={slide.image}
        >
          <SlideContent>
            <h2>{slide.title}</h2>
            <p>{slide.description}</p>
          </SlideContent>
        </Slide>
      ))}
      
      <DotsContainer>
        {slides.map((_, index) => (
          <Dot
            key={index}
            active={index === currentSlide}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </DotsContainer>
    </CarruselContainer>
  );
};

export default Carrusel;