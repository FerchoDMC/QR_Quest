import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Compass, Play, Sparkles } from 'lucide-react';
import { playClick } from '../../utils/audio';

export default function MazePathVisual({ 
  selectedOptionId,
  isSimulating = false,
  isResolved = false,
  isCorrect = false,
  allowManualSimulation = false
}) {
  const [currentStep, setCurrentStep] = useState(0); // 0: Norte, 1: Este, 2: Oeste, 3: Norte
  const [localSimulating, setLocalSimulating] = useState(false);

  const startSimulation = () => {
    if (localSimulating) return;
    setLocalSimulating(true);
    setCurrentStep(0);
    playClick();

    setTimeout(() => {
      setCurrentStep(1); // 90° der -> Este (90°)
      playClick();
    }, 450);

    setTimeout(() => {
      setCurrentStep(2); // 180° media vuelta -> Oeste (270°)
      playClick();
    }, 950);

    setTimeout(() => {
      setCurrentStep(3); // 90° der -> Norte (360°)
      playClick();
      setLocalSimulating(false);
    }, 1450);
  };

  useEffect(() => {
    if (isSimulating) {
      startSimulation();
    }
  }, [isSimulating]);

  useEffect(() => {
    if (isResolved && !localSimulating) {
      setCurrentStep(3);
    } else if (!isResolved && !isSimulating && !localSimulating) {
      setCurrentStep(0);
    }
  }, [isResolved, isSimulating]);

  // Rotaciones:
  // Paso 0: 0deg (Norte)
  // Paso 1: 90deg (Este)
  // Paso 2: 270deg (Oeste)
  // Paso 3: 360deg (Norte)
  const rotationMap = [0, 90, 270, 360];
  const wandRotation = rotationMap[currentStep] || 0;

  return (
    <div style={{
      backgroundColor: '#0F1826',
      borderRadius: 'var(--radius-md)',
      padding: '14px 10px',
      border: '1px solid rgba(212, 168, 67, 0.3)',
      boxShadow: 'inset 0 0 25px rgba(0,0,0,0.7)',
      marginBottom: '14px',
      boxSizing: 'border-box'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '8px'
      }}>
        <span style={{
          fontSize: '0.72rem',
          color: 'var(--gold-light)',
          fontFamily: 'var(--font-magic)',
          letterSpacing: '1px',
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          <Compass size={13} />
          BRÚJULA DE ORIENTACIÓN ESPACIAL
        </span>

        {allowManualSimulation && (
          <button
            onClick={startSimulation}
            disabled={localSimulating || isSimulating}
            style={{
              background: 'linear-gradient(135deg, #D4A843 0%, #9A7725 100%)',
              border: 'none',
              borderRadius: '6px',
              color: '#120B02',
              fontSize: '0.7rem',
              fontWeight: '700',
              padding: '3px 8px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              cursor: 'pointer'
            }}
          >
            <Play size={10} fill="#120B02" />
            {localSimulating ? 'Simulando...' : 'Simular Giros'}
          </button>
        )}

        {(isSimulating || localSimulating) && (
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '0.7rem',
            color: 'var(--gold-light)',
            fontWeight: '600'
          }}>
            <Sparkles size={12} className="glow-pulse" />
            Girando brújula...
          </span>
        )}
      </div>

      {/* Rosa de los vientos */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: '#162335',
        borderRadius: '10px',
        padding: '10px 8px',
        border: '1px solid rgba(255,255,255,0.06)'
      }}>
        <div style={{
          width: '76px',
          height: '76px',
          borderRadius: '50%',
          border: isResolved ? '2px solid var(--success)' : '1px solid var(--gold)',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0F1722',
          boxShadow: isResolved ? '0 0 15px rgba(46,204,113,0.4)' : 'none'
        }}>
          <span style={{ 
            position: 'absolute', 
            top: '2px', 
            fontSize: '0.7rem', 
            fontWeight: 'bold', 
            color: (isResolved || currentStep === 3) ? 'var(--success)' : 'var(--gold-light)' 
          }}>
            N
          </span>
          <span style={{ position: 'absolute', right: '4px', fontSize: '0.65rem', fontWeight: 'bold', color: currentStep === 1 ? 'var(--gold-light)' : '#94A3B8' }}>E</span>
          <span style={{ position: 'absolute', bottom: '2px', fontSize: '0.65rem', fontWeight: 'bold', color: '#94A3B8' }}>S</span>
          <span style={{ position: 'absolute', left: '4px', fontSize: '0.65rem', fontWeight: 'bold', color: currentStep === 2 ? 'var(--gold-light)' : '#94A3B8' }}>O</span>

          {/* Aguja orientable */}
          <motion.div
            animate={{ rotate: wandRotation }}
            transition={{ type: 'spring', damping: 14 }}
            style={{
              width: '4px',
              height: '44px',
              backgroundColor: isResolved ? 'var(--success)' : 'var(--crimson)',
              borderRadius: '2px',
              boxShadow: isResolved ? '0 0 10px #2ECC71' : '0 0 8px rgba(231,76,60,0.8)',
              position: 'relative'
            }}
          >
            <div style={{
              position: 'absolute',
              top: '-3px',
              left: '-3px',
              width: '10px',
              height: '10px',
              backgroundColor: isResolved ? '#2ECC71' : 'var(--gold)',
              borderRadius: '50%'
            }} />
          </motion.div>
        </div>

        {/* Pasos */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          fontSize: '0.72rem',
          maxWidth: '175px'
        }}>
          <div style={{ color: currentStep >= 0 ? '#E2E8F0' : '#64748B' }}>
            Posición inicial: <strong>Norte (0°)</strong>
          </div>
          <div style={{ color: currentStep >= 1 ? 'var(--gold-light)' : '#64748B' }}>
            {currentStep >= 1 ? '✓ ' : '• '}1. Gira 90° der ➔ <strong>Este</strong>
          </div>
          <div style={{ color: currentStep >= 2 ? 'var(--gold-light)' : '#64748B' }}>
            {currentStep >= 2 ? '✓ ' : '• '}2. Media vuelta (180°) ➔ <strong>Oeste</strong>
          </div>
          <div style={{ color: currentStep >= 3 ? 'var(--success)' : '#64748B' }}>
            {currentStep >= 3 ? '✓ ' : '• '}3. Gira 90° der ➔ <strong>Norte</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
