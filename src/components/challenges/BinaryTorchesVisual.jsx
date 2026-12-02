import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Flame, Sparkles } from 'lucide-react';
import { playTorchIgnite } from '../../utils/audio';

export default function BinaryTorchesVisual({ 
  selectedOptionId,
  isSimulating = false,
  isResolved = false,
  isCorrect = false
}) {
  // Estado de las 4 antorchas según el desafío: 8 (off), 4 (on), 2 (on), 1 (off) -> 0 1 1 0
  const [torches, setTorches] = useState([
    { id: '8', value: 8, isOn: false, label: 'Gema 8' },
    { id: '4', value: 4, isOn: true, label: 'Gema 4' },
    { id: '2', value: 2, isOn: true, label: 'Gema 2' },
    { id: '1', value: 1, isOn: false, label: 'Gema 1' }
  ]);

  const [flameIntensity, setFlameIntensity] = useState(1);

  useEffect(() => {
    if (isSimulating) {
      setFlameIntensity(1.5);
      playTorchIgnite();
      const timer = setTimeout(() => setFlameIntensity(1), 1200);
      return () => clearTimeout(timer);
    }
  }, [isSimulating]);

  return (
    <div style={{
      backgroundColor: '#0E1724',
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
        marginBottom: '10px'
      }}>
        <span style={{
          fontSize: '0.72rem',
          color: 'var(--gold-light)',
          fontFamily: 'var(--font-magic)',
          letterSpacing: '1px'
        }}>
          ANTORCHAS BINARIAS (POTENCIAS DE 2)
        </span>

        {isSimulating && (
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '0.7rem',
            color: 'var(--gold-light)',
            fontWeight: '600'
          }}>
            <Sparkles size={12} className="glow-pulse" />
            Sumando potencias activas...
          </span>
        )}
      </div>

      {/* 4 Antorchas */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'flex-end',
        marginBottom: '12px'
      }}>
        {torches.map((torch) => (
          <div
            key={torch.id}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            {/* Llama mágica */}
            <div style={{ height: '34px', display: 'flex', alignItems: 'center' }}>
              {torch.isOn ? (
                <motion.div
                  animate={{ 
                    scale: [1 * flameIntensity, 1.25 * flameIntensity, 0.95 * flameIntensity, 1.15 * flameIntensity], 
                    y: [0, -4, 0] 
                  }}
                  transition={{ repeat: Infinity, duration: 0.75 }}
                  style={{
                    color: '#E67E22',
                    filter: isResolved 
                      ? 'drop-shadow(0 0 14px #2ECC71)' 
                      : 'drop-shadow(0 0 10px #F39C12)'
                  }}
                >
                  <Flame size={torch.isOn ? 30 : 20} fill={isResolved ? '#2ECC71' : '#F39C12'} />
                </motion.div>
              ) : (
                <div style={{ width: '6px', height: '10px', backgroundColor: '#334155', borderRadius: '2px' }} />
              )}
            </div>

            {/* Soporte de la antorcha */}
            <div style={{
              width: '16px',
              height: '32px',
              backgroundColor: '#5C3814',
              borderRadius: '3px',
              border: '1px solid #8B5A2B',
              boxShadow: '0 4px 8px rgba(0,0,0,0.6)'
            }} />

            {/* Etiqueta de bit y peso */}
            <div style={{
              marginTop: '6px',
              backgroundColor: torch.isOn 
                ? (isResolved ? 'rgba(46, 204, 113, 0.25)' : 'rgba(243, 156, 18, 0.2)') 
                : '#1E293B',
              border: torch.isOn 
                ? (isResolved ? '1px solid var(--success)' : '1px solid #F39C12') 
                : '1px solid #475569',
              borderRadius: '6px',
              padding: '2px 6px',
              textAlign: 'center',
              minWidth: '40px'
            }}>
              <span style={{
                fontSize: '0.85rem',
                fontWeight: '900',
                color: torch.isOn ? (isResolved ? 'var(--success)' : '#F1C40F') : '#64748B'
              }}>
                {torch.isOn ? '1' : '0'}
              </span>
              <span style={{ fontSize: '0.62rem', color: '#CBD5E1', display: 'block' }}>
                Peso: {torch.value}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Visor de Estado Binario & Simulación */}
      <div style={{
        backgroundColor: '#162335',
        borderRadius: '8px',
        padding: '8px',
        textAlign: 'center',
        border: isResolved ? '1px solid var(--success)' : '1px dashed var(--gold)',
        fontSize: '0.8rem'
      }}>
        {isResolved || isSimulating ? (
          <div>
            <span style={{ color: '#94A3B8' }}>Conversión: </span>
            <strong style={{ color: 'var(--gold-light)' }}>
              (4 × 1) + (2 × 1) = <span style={{ color: 'var(--success)', fontSize: '1rem' }}>6 decimal</span>
            </strong>
          </div>
        ) : (
          <div>
            <span style={{ color: '#94A3B8' }}>Registro Binario: </span>
            <strong style={{ color: 'var(--gold-light)', letterSpacing: '4px', fontSize: '0.95rem' }}>
              0 1 1 0
            </strong>
          </div>
        )}
      </div>
    </div>
  );
}
