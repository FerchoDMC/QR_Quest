import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Lock, Unlock, Sparkles } from 'lucide-react';
import { playClick } from '../../utils/audio';

export default function SpellToggleVisual({ 
  selectedOptionId,
  isSimulating = false,
  isResolved = false,
  onToggle
}) {
  // Determinar estado de las runas según la opción seleccionada
  let solActive = false;
  let lunaActive = false;
  let statusMessage = 'Selecciona una combinación para conjurar el umbral';

  if (selectedOptionId === 'opt_a') {
    // Sol inactivo y Luna inactiva
    solActive = false;
    lunaActive = false;
    statusMessage = 'Oscuridad Total: El cerrojo permanece inmóvil';
  } else if (selectedOptionId === 'opt_b') {
    // Sol activo y Luna activa
    solActive = true;
    lunaActive = true;
    statusMessage = '¡Peligro! Las bestias despiertan por la luz lunar';
  } else if (selectedOptionId === 'opt_c') {
    // Sol activo y Luna inactiva (CORRECTA)
    solActive = true;
    lunaActive = false;
    statusMessage = '¡Encantamiento exacto! La luz solar disuelve el cerrojo';
  } else if (selectedOptionId === 'opt_d') {
    // Sol inactivo y Luna activa
    solActive = false;
    lunaActive = true;
    statusMessage = 'Luna solitaria: Se requiere la luz del Sol para abrir';
  }

  const isUnlocked = solActive && !lunaActive && (isResolved || Boolean(selectedOptionId));

  return (
    <div style={{
      backgroundColor: '#0E1726',
      borderRadius: 'var(--radius-md)',
      padding: '16px 12px',
      border: '1px solid rgba(212, 168, 67, 0.3)',
      boxShadow: 'inset 0 0 25px rgba(0,0,0,0.7)',
      marginBottom: '14px',
      boxSizing: 'border-box'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '12px'
      }}>
        <span style={{
          fontSize: '0.72rem',
          color: 'var(--gold-light)',
          fontFamily: 'var(--font-magic)',
          letterSpacing: '1px'
        }}>
          CERRADURA ELEMENTAL DE LAS SOMBRAS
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
            Evaluando runas...
          </span>
        )}
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        gap: '8px'
      }}>
        {/* Runa SOL */}
        <motion.div
          animate={solActive ? { scale: [1, 1.05, 1] } : {}}
          transition={{ repeat: Infinity, duration: 2 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <div style={{
            width: '52px',
            height: '52px',
            borderRadius: '12px',
            background: solActive
              ? 'radial-gradient(circle, #F39C12 0%, #D35400 100%)'
              : '#1E293B',
            border: solActive ? '2px solid #F1C40F' : '1px solid #475569',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: solActive ? '#FFF' : '#64748B',
            boxShadow: solActive ? '0 0 16px rgba(243, 156, 18, 0.6)' : 'none',
            transition: 'all 0.25s ease'
          }}>
            <Sun size={26} className={solActive ? 'glow-pulse' : ''} />
          </div>
          <span style={{
            fontSize: '0.7rem',
            fontWeight: '700',
            color: solActive ? '#F1C40F' : '#64748B'
          }}>
            Runa Sol: {solActive ? 'Activa' : 'Inactiva'}
          </span>
        </motion.div>

        {/* Cerradura Central */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px'
        }}>
          <motion.div
            animate={isUnlocked ? { scale: [1, 1.12, 1] } : {}}
            transition={{ repeat: Infinity, duration: 2 }}
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: isUnlocked ? 'var(--emerald)' : '#1E293B',
              border: isUnlocked ? '2px solid var(--success)' : '2px solid var(--crimson)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: isUnlocked ? '#FFF' : 'var(--crimson)',
              boxShadow: isUnlocked ? '0 0 16px rgba(46,204,113,0.6)' : 'none',
              transition: 'all 0.3s ease'
            }}
          >
            {isUnlocked ? <Unlock size={22} /> : <Lock size={22} />}
          </motion.div>
          <span style={{
            fontSize: '0.62rem',
            color: isUnlocked ? 'var(--success)' : 'var(--crimson)',
            fontWeight: '700'
          }}>
            {isUnlocked ? 'ABIERTA' : 'BLOQUEADA'}
          </span>
        </div>

        {/* Runa LUNA */}
        <motion.div
          animate={lunaActive ? { scale: [1, 1.05, 1] } : {}}
          transition={{ repeat: Infinity, duration: 2 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <div style={{
            width: '52px',
            height: '52px',
            borderRadius: '12px',
            background: lunaActive
              ? 'radial-gradient(circle, #34495E 0%, #1A252F 100%)'
              : '#1E293B',
            border: lunaActive ? '2px solid #5DADE2' : '1px solid #475569',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: lunaActive ? '#5DADE2' : '#64748B',
            boxShadow: lunaActive ? '0 0 12px rgba(93, 173, 226, 0.4)' : 'none',
            transition: 'all 0.25s ease'
          }}>
            <Moon size={24} />
          </div>
          <span style={{
            fontSize: '0.7rem',
            fontWeight: '700',
            color: lunaActive ? '#5DADE2' : '#64748B'
          }}>
            Runa Luna: {lunaActive ? 'Activa' : 'Inactiva'}
          </span>
        </motion.div>
      </div>

      <div style={{
        marginTop: '10px',
        backgroundColor: '#162335',
        borderRadius: '6px',
        padding: '6px 8px',
        textAlign: 'center',
        fontSize: '0.68rem',
        color: isUnlocked ? 'var(--success)' : '#94A3B8'
      }}>
        {statusMessage}
      </div>
    </div>
  );
}
