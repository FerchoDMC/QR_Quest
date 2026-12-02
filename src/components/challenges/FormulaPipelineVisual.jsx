import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Workflow, Sparkles } from 'lucide-react';

export default function FormulaPipelineVisual({ 
  selectedOptionId,
  isSimulating = false,
  isResolved = false,
  isCorrect = false
}) {
  const isAnswered = isResolved || isSimulating || Boolean(selectedOptionId);

  // Mapeo de secuencias según la opción elegida
  const optionPipelines = {
    opt_a: [
      { code: 'B', name: 'Pesar', icon: '⚖️', ok: true },
      { code: 'C', name: 'Disolver', icon: '🥣', ok: true },
      { code: 'D', name: 'Hervir', icon: '🔥', ok: true },
      { code: 'A', name: 'Decantar', icon: '🏆', ok: true }
    ],
    opt_b: [
      { code: 'B', name: 'Pesar', icon: '⚖️', ok: true },
      { code: 'D', name: 'Hervir', icon: '🔥', ok: false, error: 'Falta disolver' },
      { code: 'C', name: 'Disolver', icon: '🥣', ok: false },
      { code: 'A', name: 'Decantar', icon: '🏆', ok: false }
    ],
    opt_c: [
      { code: 'C', name: 'Disolver', icon: '🥣', ok: false, error: 'Falta pesar' },
      { code: 'B', name: 'Pesar', icon: '⚖️', ok: false },
      { code: 'D', name: 'Hervir', icon: '🔥', ok: false },
      { code: 'A', name: 'Decantar', icon: '🏆', ok: false }
    ],
    opt_d: [
      { code: 'A', name: 'Decantar', icon: '🏆', ok: false, error: 'Caldero frío' },
      { code: 'D', name: 'Hervir', icon: '🔥', ok: false },
      { code: 'C', name: 'Disolver', icon: '🥣', ok: false },
      { code: 'B', name: 'Pesar', icon: '⚖️', ok: false }
    ]
  };

  const activePipeline = selectedOptionId ? optionPipelines[selectedOptionId] : null;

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
          letterSpacing: '1px',
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          <Workflow size={13} />
          PIPELINE & DEPENDENCIAS DE TAREAS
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
            Validando flujo...
          </span>
        )}
      </div>

      {/* Si NO ha respondido: Muestra el esquema de dependencias sin revelar la solución */}
      {!isAnswered ? (
        <div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '6px',
            marginBottom: '10px'
          }}>
            <div style={{ backgroundColor: '#162335', padding: '6px 8px', borderRadius: '6px', fontSize: '0.68rem', color: '#CBD5E1' }}>
              <strong style={{ color: 'var(--gold-light)' }}>Fase A:</strong> Decantar (Exige Hervir)
            </div>
            <div style={{ backgroundColor: '#162335', padding: '6px 8px', borderRadius: '6px', fontSize: '0.68rem', color: '#CBD5E1' }}>
              <strong style={{ color: 'var(--gold-light)' }}>Fase B:</strong> Pesar (Independiente)
            </div>
            <div style={{ backgroundColor: '#162335', padding: '6px 8px', borderRadius: '6px', fontSize: '0.68rem', color: '#CBD5E1' }}>
              <strong style={{ color: 'var(--gold-light)' }}>Fase C:</strong> Disolver (Exige Pesar)
            </div>
            <div style={{ backgroundColor: '#162335', padding: '6px 8px', borderRadius: '6px', fontSize: '0.68rem', color: '#CBD5E1' }}>
              <strong style={{ color: 'var(--gold-light)' }}>Fase D:</strong> Hervir (Exige Disolver)
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            backgroundColor: '#121D2C',
            padding: '8px',
            borderRadius: '8px',
            border: '1px dashed rgba(212,168,67,0.3)',
            fontSize: '0.75rem',
            color: '#94A3B8'
          }}>
            <span>Paso 1</span> ➔ <span>Paso 2</span> ➔ <span>Paso 3</span> ➔ <span>Paso 4</span>
          </div>
        </div>
      ) : (
        /* Si ya seleccionó una opción o está simulando: Muestra el flujo en tiempo real */
        <div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '4px'
          }}>
            {activePipeline?.map((step, idx) => {
              const isStepOk = step.ok || (selectedOptionId === 'opt_a');

              return (
                <React.Fragment key={idx}>
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: idx * 0.15 }}
                    style={{
                      flex: 1,
                      backgroundColor: isStepOk ? 'rgba(46, 204, 113, 0.15)' : 'rgba(231, 76, 60, 0.2)',
                      border: isStepOk ? '1px solid var(--success)' : '1px solid var(--crimson)',
                      borderRadius: '8px',
                      padding: '6px 2px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '2px',
                      minWidth: 0
                    }}
                  >
                    <span style={{ fontSize: '1.1rem' }}>{step.icon}</span>
                    <span style={{
                      fontSize: '0.62rem',
                      fontWeight: '700',
                      color: isStepOk ? 'var(--success)' : '#FF7675',
                      textAlign: 'center'
                    }}>
                      {step.name}
                    </span>
                  </motion.div>

                  {idx < activePipeline.length - 1 && (
                    <span style={{ 
                      color: isStepOk ? 'var(--gold)' : '#FF7675', 
                      fontSize: '0.75rem',
                      fontWeight: 'bold'
                    }}>
                      ➔
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <div style={{
            marginTop: '10px',
            backgroundColor: '#162335',
            borderRadius: '6px',
            padding: '6px 8px',
            textAlign: 'center',
            fontSize: '0.7rem',
            color: selectedOptionId === 'opt_a' ? 'var(--success)' : '#FF7675',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '4px'
          }}>
            {selectedOptionId === 'opt_a' ? (
              <>
                <CheckCircle2 size={13} color="var(--success)" />
                ¡Secuencia válida! Todas las dependencias resueltas en orden.
              </>
            ) : (
              <>
                <AlertTriangle size={13} color="#FF7675" />
                Flujo colapsado: Se intentó ejecutar una fase antes de su dependencia.
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
