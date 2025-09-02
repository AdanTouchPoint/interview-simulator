// components/Intro.tsx
'use client';

import { useState } from 'react';


const Intro = () => {
  const [selectedTopic, setSelectedTopic] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const topics = [
    { value: 'tecnologia', label: 'Tecnología y Desarrollo' },
    { value: 'marketing', label: 'Marketing Digital' },
    { value: 'finanzas', label: 'Finanzas y Contabilidad' },
    { value: 'recursos-humanos', label: 'Recursos Humanos' },
    { value: 'ventas', label: 'Ventas y Atención al Cliente' },
    { value: 'gerencial', label: 'Puestos Gerenciales' },
    { value: 'general', label: 'Entrevista General' },
    { value: 'startup', label: 'Entrevistas para Startups' },
  ];

  const requirements = [
    'Navegador moderno (Chrome, Firefox, Safari, Edge)',
    'Conexión a internet estable',
    'Micrófono para respuestas de voz',
    '15-30 minutos de tiempo por simulación',
    'Actitud positiva y ganas de mejorar',
  ];

  const handleStartSimulation = () => {
    if (!selectedTopic) {
      alert('Por favor, selecciona un tema para continuar.');
      return;
    }
    
    setIsLoading(true);
    
    // Simular tiempo de carga
    setTimeout(() => {
      setIsLoading(false);
      alert(`¡Simulación de ${topics.find(t => t.value === selectedTopic)?.label} iniciada!`);
      // Aquí iría la navegación a la página de simulación
      // router.push(`/simulacion?tema=${selectedTopic}`);
    }, 1500);
  };

  return (
    <div className="intro-container">
      <div className="glass-card">
        {/* Header */}
        <div className="header">
          <div className="header-overlay"></div>
          <div className="header-content">
            <div className="logo">
             
            </div>
            <h1>InterviewSim</h1>
            <p>Domina el arte de las entrevistas con nuestra plataforma de simulación inteligente</p>
          </div>
        </div>

        {/* Content */}
        <div className="content">
          {/* Introducción */}
          <div className="intro-section">
            <h2 className="section-title">
              
              Introducción al Simulador
            </h2>
            <p className="intro-text">
              Nuestro simulador de entrevistas utiliza tecnología avanzada para recrear experiencias realistas de entrevista. 
              Practica en cualquier momento, recibe retroalimentación instantánea y mejora tus habilidades de comunicación, 
              confianza y desempeño en entrevistas.
            </p>
            <p className="intro-text">
              Ideal para profesionales que buscan cambiar de trabajo, recién graduados o cualquier persona que quiera 
              prepararse para oportunidades laborales.
            </p>
          </div>

          {/* Requisitos */}
          <div className="requirements-section">
            <h2 className="section-title">
         
              Requisitos
            </h2>
            <ul className="requirements-list">
              {requirements.map((req, index) => (
                <li key={index}>
                  <span className="check-icon">
                    
                  </span>
                  {req}
                </li>
              ))}
            </ul>
          </div>

          {/* Selección de tema */}
          <div className="selection-section">
            <h2 className="section-title">
              
              Selección de Tema
            </h2>
            <p className="intro-text">
              Elige el área profesional en la que deseas practicar. Cada tema incluye preguntas específicas y criterios 
              de evaluación relevantes para ese campo.
            </p>

            <div className="select-wrapper">
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="topic-select"
              >
                <option value="">Selecciona un área profesional</option>
                {topics.map((topic) => (
                  <option key={topic.value} value={topic.value}>
                    {topic.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleStartSimulation}
              disabled={isLoading}
              className={`start-btn ${isLoading ? 'loading' : ''} ${!selectedTopic ? 'disabled' : ''}`}
            >
              {isLoading ? (
                <>
                  
                  Preparando simulación...
                </>
              ) : (
                <>
                  
                  Comenzar Simulación
                </>
              )}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="footer">
          <p>© 2023 InterviewSim. Todos los derechos reservados. | Diseñado para ayudarte a alcanzar tu potencial profesional</p>
        </div>
      </div>

      <style jsx>{`
        .intro-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
          font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
          color: #1e293b;
        }
        
        .glass-card {
          width: 100%;
          max-width: 900px;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.5);
          animation: slideUp 0.8s ease-out;
        }
        
        .header {
          background: linear-gradient(120deg, #2563eb, #7c3aed);
          color: white;
          padding: 40px 30px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        
        .header-overlay:before {
          content: '';
          position: absolute;
          top: -50%;
          right: -50%;
          width: 100%;
          height: 200%;
          background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 20%);
          transform: rotate(30deg);
        }
        
        .header-content {
          position: relative;
          z-index: 2;
        }
        
        .logo {
          font-size: 2.8rem;
          margin-bottom: 15px;
          display: inline-block;
          background: linear-gradient(45deg, #fff, #e0f2fe);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .header h1 {
          font-size: 2.5rem;
          margin-bottom: 10px;
          font-weight: 700;
        }
        
        .header p {
          font-size: 1.2rem;
          opacity: 0.9;
          max-width: 600px;
          margin: 0 auto;
        }
        
        .content {
          padding: 40px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
        }
        
        .intro-section, .requirements-section {
          margin-bottom: 0;
        }
        
        .section-title {
          color: #2563eb;
          margin-bottom: 20px;
          font-size: 1.5rem;
          font-weight: 600;
          display: flex;
          align-items: center;
        }
        
        .section-icon {
          margin-right: 10px;
          background: linear-gradient(45deg, #2563eb, #7c3aed);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .intro-text {
          color: #64748b;
          margin-bottom: 20px;
          line-height: 1.7;
        }
        
        .requirements-list {
          list-style: none;
        }
        
        .requirements-list li {
          margin-bottom: 15px;
          padding-left: 35px;
          position: relative;
          color: #64748b;
        }
        
        .check-icon {
          position: absolute;
          left: 0;
          top: 2px;
          width: 24px;
          height: 24px;
          background: linear-gradient(45deg, #10b981, #34d399);
          border-radius: 50%;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
        }
        
        .selection-section {
          grid-column: 1 / span 2;
          background: #f8fafc;
          padding: 30px;
          border-radius: 16px;
          margin-top: 10px;
        }
        
        .select-wrapper {
          position: relative;
          margin: 25px 0;
        }
        
        .select-wrapper:after {
          content: '▼';
          font-size: 12px;
          color: #2563eb;
          position: absolute;
          right: 20px;
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
        }
        
        .topic-select {
          width: 100%;
          padding: 16px 20px;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          font-size: 1rem;
          background-color: white;
          appearance: none;
          transition: all 0.3s ease;
          color: #1e293b;
          font-weight: 500;
          cursor: pointer;
        }
        
        .topic-select:focus {
          outline: none;
          border-color: #2563eb;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
        }
        
        .start-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          padding: 18px;
          background: linear-gradient(120deg, #2563eb, #7c3aed);
          color: white;
          border: none;
          border-radius: 12px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 6px rgba(37, 99, 235, 0.2);
        }
        
        .start-btn:hover:not(.disabled):not(.loading) {
          transform: translateY(-2px);
          box-shadow: 0 6px 12px rgba(37, 99, 235, 0.25);
        }
        
        .start-btn:active:not(.disabled):not(.loading) {
          transform: translateY(0);
        }
        
        .start-btn.disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        
        .start-btn.loading {
          opacity: 0.8;
          cursor: wait;
        }
        
        .spinning {
          animation: spin 1s linear infinite;
        }
        
        .footer {
          text-align: center;
          padding: 25px;
          background-color: #f8fafc;
          color: #64748b;
          font-size: 0.9rem;
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @media (max-width: 768px) {
          .content {
            grid-template-columns: 1fr;
            padding: 20px;
          }
          
          .selection-section {
            grid-column: 1;
          }
          
          .header h1 {
            font-size: 2rem;
          }
          
          .header p {
            font-size: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Intro;