import React from 'react';
import type { CharacterId, VisualToken } from '../game/types.ts';

interface CharacterProps {
  id: CharacterId;
  mood?: 'idle' | 'walk' | 'jump' | 'talk';
  className?: string;
}

export const CartoonCharacter: React.FC<CharacterProps> = ({
  id,
  mood = 'idle',
  className = 'w-24 h-24',
}) => {
  const animClass =
    mood === 'jump'
      ? 'animate-character-jump'
      : mood === 'walk'
        ? 'animate-character-walk'
        : mood === 'talk'
          ? 'animate-gentle-wiggle'
          : 'animate-float-slow';

  if (id === 'bimo') {
    return (
      <svg viewBox="0 0 120 120" className={`${className} ${animClass} drop-shadow-md`}>
        <defs>
          <radialGradient id="bimoSkin" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FDE2C4" />
            <stop offset="100%" stopColor="#E6A979" />
          </radialGradient>
          <linearGradient id="bimoCap" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
          <linearGradient id="bimoVest" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FACC15" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>
        {/* Body & Vest */}
        <path d="M36 74 C36 62 84 62 84 74 L88 106 C88 112 32 112 32 106 Z" fill="#22C55E" />
        <path d="M40 72 L52 72 L52 108 L36 108 Z" fill="url(#bimoVest)" />
        <path d="M68 72 L80 72 L84 108 L68 108 Z" fill="url(#bimoVest)" />
        {/* Head */}
        <circle cx="60" cy="48" r="26" fill="url(#bimoSkin)" />
        {/* Ears */}
        <circle cx="34" cy="50" r="6" fill="#E6A979" />
        <circle cx="86" cy="50" r="6" fill="#E6A979" />
        {/* Explorer Cap */}
        <path d="M34 40 C34 18 86 18 86 40 Z" fill="url(#bimoCap)" />
        <path d="M32 38 Q60 32 95 41 Q70 46 32 41 Z" fill="#0369A1" />
        <rect x="53" y="23" width="14" height="10" rx="3" fill="#FEF08A" />
        {/* Eyes & Smile */}
        <circle cx="50" cy="49" r="4" fill="#1E293B" />
        <circle cx="70" cy="49" r="4" fill="#1E293B" />
        <circle cx="51.5" cy="47.5" r="1.4" fill="#FFFFFF" />
        <circle cx="71.5" cy="47.5" r="1.4" fill="#FFFFFF" />
        <circle cx="43" cy="56" r="3.5" fill="#FB7185" fillOpacity="0.45" />
        <circle cx="77" cy="56" r="3.5" fill="#FB7185" fillOpacity="0.45" />
        <path
          d={mood === 'talk' ? 'M52 59 Q60 67 68 59 Z' : 'M51 59 Q60 66 69 59'}
          fill={mood === 'talk' ? '#E11D48' : 'none'}
          stroke="#7C2D12"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (id === 'lala') {
    return (
      <svg viewBox="0 0 120 120" className={`${className} ${animClass} drop-shadow-md`}>
        <defs>
          <radialGradient id="lalaSkin" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFE5CE" />
            <stop offset="100%" stopColor="#E9B084" />
          </radialGradient>
          <linearGradient id="lalaShirt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FB7185" />
            <stop offset="100%" stopColor="#E11D48" />
          </linearGradient>
        </defs>
        {/* Twin Pigtails */}
        <circle cx="28" cy="36" r="13" fill="#3B2314" />
        <circle cx="92" cy="36" r="13" fill="#3B2314" />
        <circle cx="35" cy="38" r="4" fill="#FACC15" />
        <circle cx="85" cy="38" r="4" fill="#FACC15" />
        {/* Teal Backpack Straps & Shirt */}
        <path d="M36 74 C36 62 84 62 84 74 L88 108 L32 108 Z" fill="url(#lalaShirt)" />
        <path d="M42 72 L42 108 L78 108 L78 72 Z" fill="#2563EB" />
        <circle cx="60" cy="89" r="6" fill="#FEF08A" />
        {/* Hair Bangs & Head */}
        <circle cx="60" cy="49" r="26" fill="url(#lalaSkin)" />
        <path d="M34 45 C36 22 84 22 86 45 C76 34 62 34 60 39 C55 33 42 35 34 45 Z" fill="#3B2314" />
        {/* Eyes & Smile */}
        <circle cx="50" cy="51" r="4" fill="#1E293B" />
        <circle cx="70" cy="51" r="4" fill="#1E293B" />
        <circle cx="51.5" cy="49.5" r="1.4" fill="#FFFFFF" />
        <circle cx="71.5" cy="49.5" r="1.4" fill="#FFFFFF" />
        <circle cx="43" cy="57" r="3.5" fill="#FB7185" fillOpacity="0.5" />
        <circle cx="77" cy="57" r="3.5" fill="#FB7185" fillOpacity="0.5" />
        <path
          d={mood === 'talk' ? 'M52 60 Q60 68 68 60 Z' : 'M51 60 Q60 67 69 60'}
          fill={mood === 'talk' ? '#E11D48' : 'none'}
          stroke="#7C2D12"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (id === 'rusa') {
    return (
      <svg viewBox="0 0 120 120" className={`${className} ${animClass} drop-shadow-md`}>
        {/* Cute Fawn Deer */}
        <path d="M44 26 L38 12 M44 20 L48 14" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
        <path d="M76 26 L82 12 M76 20 L72 14" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="34" cy="40" rx="11" ry="6" transform="rotate(-25 34 40)" fill="#D97706" />
        <ellipse cx="86" cy="40" rx="11" ry="6" transform="rotate(25 86 40)" fill="#D97706" />
        <ellipse cx="60" cy="86" rx="22" ry="22" fill="#D97706" />
        <ellipse cx="60" cy="89" rx="13" ry="15" fill="#FEF3C7" />
        <circle cx="60" cy="50" r="24" fill="#F59E0B" />
        <ellipse cx="60" cy="58" rx="13" ry="10" fill="#FEF3C7" />
        <circle cx="50" cy="47" r="4" fill="#1E293B" />
        <circle cx="70" cy="47" r="4" fill="#1E293B" />
        <circle cx="51.5" cy="45.5" r="1.4" fill="#FFFFFF" />
        <circle cx="71.5" cy="45.5" r="1.4" fill="#FFFFFF" />
        <ellipse cx="60" cy="55" rx="4.5" ry="3" fill="#451A03" />
        <path d="M54 62 Q60 66 66 62" fill="none" stroke="#451A03" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="50" cy="34" r="2.5" fill="#FEF3C7" />
        <circle cx="70" cy="34" r="2.5" fill="#FEF3C7" />
      </svg>
    );
  }

  if (id === 'gajah') {
    return (
      <svg viewBox="0 0 120 120" className={`${className} ${animClass} drop-shadow-md`}>
        <ellipse cx="26" cy="54" rx="18" ry="22" fill="#94A3B8" />
        <ellipse cx="94" cy="54" rx="18" ry="22" fill="#94A3B8" />
        <ellipse cx="26" cy="55" rx="11" ry="15" fill="#FDA4AF" />
        <ellipse cx="94" cy="55" rx="11" ry="15" fill="#FDA4AF" />
        <circle cx="60" cy="54" r="28" fill="#CBD5E1" />
        <path d="M55 56 Q55 88 73 84 Q78 82 74 75 Q66 78 65 56 Z" fill="#94A3B8" />
        <circle cx="48" cy="46" r="4" fill="#1E293B" />
        <circle cx="72" cy="46" r="4" fill="#1E293B" />
        <circle cx="49" cy="45" r="1.3" fill="#FFFFFF" />
        <circle cx="73" cy="45" r="1.3" fill="#FFFFFF" />
        <circle cx="40" cy="55" r="4" fill="#FDA4AF" fillOpacity="0.6" />
        <circle cx="80" cy="55" r="4" fill="#FDA4AF" fillOpacity="0.6" />
      </svg>
    );
  }

  if (id === 'lumba') {
    return (
      <svg viewBox="0 0 120 120" className={`${className} ${animClass} drop-shadow-md`}>
        <path d="M24 72 C24 38 66 24 88 46 C96 54 106 58 106 64 C106 70 92 70 84 68 C74 84 44 92 26 88 L16 98 L22 80 Z" fill="#38BDF8" />
        <path d="M36 74 C44 62 66 56 84 64 C74 78 52 84 36 74 Z" fill="#E0F2FE" />
        <path d="M52 34 L62 18 L68 35 Z" fill="#0284C7" />
        <circle cx="78" cy="52" r="4" fill="#0F172A" />
        <circle cx="79.5" cy="50.5" r="1.4" fill="#FFFFFF" />
        <path d="M84 60 Q91 63 97 60" fill="none" stroke="#0369A1" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'penyu') {
    return (
      <svg viewBox="0 0 120 120" className={`${className} ${animClass} drop-shadow-md`}>
        <ellipse cx="34" cy="44" rx="14" ry="8" transform="rotate(-35 34 44)" fill="#4ADE80" />
        <ellipse cx="86" cy="44" rx="14" ry="8" transform="rotate(35 86 44)" fill="#4ADE80" />
        <ellipse cx="38" cy="86" rx="11" ry="7" transform="rotate(30 38 86)" fill="#4ADE80" />
        <ellipse cx="82" cy="86" rx="11" ry="7" transform="rotate(-30 82 86)" fill="#4ADE80" />
        <circle cx="60" cy="28" r="14" fill="#4ADE80" />
        <circle cx="55" cy="25" r="2.8" fill="#1E293B" />
        <circle cx="65" cy="25" r="2.8" fill="#1E293B" />
        <path d="M55 33 Q60 36 65 33" fill="none" stroke="#14532D" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="60" cy="64" rx="28" ry="30" fill="#16A34A" stroke="#14532D" strokeWidth="3" />
        <polygon points="60,44 74,56 68,74 52,74 46,56" fill="#86EFAC" fillOpacity="0.45" />
      </svg>
    );
  }

  // Roket
  return (
    <svg viewBox="0 0 120 120" className={`${className} ${animClass} drop-shadow-md`}>
      <path d="M46 90 L30 104 L48 72 Z" fill="#EF4444" />
      <path d="M74 90 L90 104 L72 72 Z" fill="#EF4444" />
      <path d="M50 92 Q60 116 70 92 Z" fill="#FACC15" />
      <path d="M60 16 C80 34 82 70 74 92 L46 92 C38 70 40 34 60 16 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
      <path d="M60 16 C70 25 74 35 76 42 L44 42 C46 35 50 25 60 16 Z" fill="#EF4444" />
      <circle cx="60" cy="60" r="12" fill="#38BDF8" stroke="#0284C7" strokeWidth="4" />
      <circle cx="56" cy="56" r="3" fill="#FFFFFF" />
    </svg>
  );
};

export const PlanetPintarCover: React.FC<{ className?: string }> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 400 300" className={className} preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="spaceBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#1E1B4B" />
        <stop offset="55%" stopColor="#312E81" />
        <stop offset="100%" stopColor="#4C1D95" />
      </linearGradient>
      <radialGradient id="saturnBody" cx="35%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="60%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#EA580C" />
      </radialGradient>
      <radialGradient id="bluePlanet" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#67E8F9" />
        <stop offset="100%" stopColor="#0284C7" />
      </radialGradient>
    </defs>
    <rect width="400" height="300" fill="url(#spaceBg)" />
    {/* Stars */}
    <circle cx="48" cy="44" r="3" fill="#FEF08A" />
    <circle cx="110" cy="28" r="2" fill="#FFFFFF" />
    <circle cx="340" cy="46" r="3.5" fill="#FDE047" />
    <circle cx="290" cy="84" r="2" fill="#FFFFFF" />
    <circle cx="58" cy="230" r="2.5" fill="#93C5FD" />
    <circle cx="355" cy="215" r="3" fill="#F9A8D4" />
    <path d="M84 82 L88 92 L98 96 L88 100 L84 110 L80 100 L70 96 L80 92 Z" fill="#FDE047" />
    {/* Blue Planet */}
    <circle cx="88" cy="208" r="34" fill="url(#bluePlanet)" />
    <circle cx="78" cy="198" r="7" fill="#BAE6FD" fillOpacity="0.4" />
    {/* Smiling Ringed Saturn */}
    <ellipse cx="220" cy="150" rx="108" ry="26" transform="rotate(-14 220 150)" fill="none" stroke="#67E8F9" strokeWidth="14" strokeOpacity="0.8" />
    <circle cx="220" cy="150" r="56" fill="url(#saturnBody)" />
    <path d="M120 165 Q220 205 322 136" fill="none" stroke="#A5F3FC" strokeWidth="14" strokeLinecap="round" />
    <circle cx="204" cy="142" r="5" fill="#1E293B" />
    <circle cx="236" cy="142" r="5" fill="#1E293B" />
    <path d="M207 156 Q220 167 233 156" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
    {/* Cute Rocket */}
    <g transform="translate(300 135) rotate(22)">
      <path d="M10 56 L0 68 L14 44 Z" fill="#F43F5E" />
      <path d="M34 56 L44 68 L30 44 Z" fill="#F43F5E" />
      <path d="M15 58 Q22 78 29 58 Z" fill="#FDE047" />
      <path d="M22 6 C35 20 36 42 31 58 L13 58 C8 42 9 20 22 6 Z" fill="#FFFFFF" />
      <path d="M22 6 C29 12 31 19 32 24 L12 24 C13 19 15 12 22 6 Z" fill="#F43F5E" />
      <circle cx="22" cy="36" r="7" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
    </g>
  </svg>
);

export const ItemSvgIcon: React.FC<{ itemKey: string; className?: string; colorHex?: string }> = ({
  itemKey,
  className = 'w-16 h-16',
  colorHex,
}) => {
  switch (itemKey) {
    // Animals
    case 'kucing':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <polygon points="24,42 20,16 42,28" fill="#FB923C" />
          <polygon points="76,42 80,16 58,28" fill="#FB923C" />
          <circle cx="50" cy="54" r="30" fill="#FDBA74" />
          <circle cx="39" cy="50" r="4" fill="#1E293B" />
          <circle cx="61" cy="50" r="4" fill="#1E293B" />
          <polygon points="50,60 45,55 55,55" fill="#F43F5E" />
          <path d="M42 64 Q50 70 58 64" fill="none" stroke="#7C2D12" strokeWidth="3" strokeLinecap="round" />
          <path d="M20 56 H32 M20 62 H32 M68 56 H80 M68 62 H80" stroke="#7C2D12" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'anjing':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <ellipse cx="22" cy="52" rx="11" ry="22" transform="rotate(14 22 52)" fill="#92400E" />
          <ellipse cx="78" cy="52" rx="11" ry="22" transform="rotate(-14 78 52)" fill="#92400E" />
          <circle cx="50" cy="54" r="28" fill="#D97706" />
          <ellipse cx="50" cy="64" rx="15" ry="12" fill="#FEF3C7" />
          <circle cx="40" cy="48" r="4" fill="#1E293B" />
          <circle cx="60" cy="48" r="4" fill="#1E293B" />
          <ellipse cx="50" cy="58" rx="6" ry="4" fill="#1E293B" />
          <path d="M46 67 Q50 74 54 67" fill="#FB7185" />
        </svg>
      );
    case 'sapi':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M28 28 Q20 18 28 16 Q34 22 36 28" fill="#FDE047" />
          <path d="M72 28 Q80 18 72 16 Q66 22 64 28" fill="#FDE047" />
          <ellipse cx="20" cy="42" rx="10" ry="6" fill="#1E293B" />
          <ellipse cx="80" cy="42" rx="10" ry="6" fill="#1E293B" />
          <circle cx="50" cy="52" r="28" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="38" cy="36" r="8" fill="#1E293B" />
          <ellipse cx="50" cy="65" rx="20" ry="13" fill="#FBCFE8" />
          <circle cx="40" cy="48" r="4" fill="#1E293B" />
          <circle cx="60" cy="48" r="4" fill="#1E293B" />
          <circle cx="43" cy="63" r="2.5" fill="#BE185D" />
          <circle cx="57" cy="63" r="2.5" fill="#BE185D" />
        </svg>
      );
    case 'bebek':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="52" r="28" fill="#FACC15" />
          <circle cx="40" cy="45" r="4" fill="#1E293B" />
          <circle cx="60" cy="45" r="4" fill="#1E293B" />
          <ellipse cx="50" cy="60" rx="15" ry="8" fill="#F97316" />
          <path d="M40 60 Q50 64 60 60" fill="none" stroke="#9A3412" strokeWidth="2" />
        </svg>
      );
    case 'burung':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="54" r="27" fill="#38BDF8" />
          <ellipse cx="24" cy="56" rx="10" ry="14" fill="#0284C7" />
          <ellipse cx="76" cy="56" rx="10" ry="14" fill="#0284C7" />
          <ellipse cx="50" cy="64" rx="16" ry="13" fill="#E0F2FE" />
          <circle cx="40" cy="47" r="4" fill="#1E293B" />
          <circle cx="60" cy="47" r="4" fill="#1E293B" />
          <polygon points="50,60 44,51 56,51" fill="#F59E0B" />
        </svg>
      );
    case 'katak':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="34" cy="34" r="11" fill="#22C55E" />
          <circle cx="66" cy="34" r="11" fill="#22C55E" />
          <circle cx="34" cy="34" r="6" fill="#FFFFFF" />
          <circle cx="66" cy="34" r="6" fill="#FFFFFF" />
          <circle cx="34" cy="34" r="3" fill="#1E293B" />
          <circle cx="66" cy="34" r="3" fill="#1E293B" />
          <ellipse cx="50" cy="58" rx="30" ry="23" fill="#4ADE80" />
          <path d="M35 60 Q50 72 65 60" fill="none" stroke="#14532D" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'gajah':
      return <CartoonCharacter id="gajah" className={className} />;
    case 'singa':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="52" r="36" fill="#EA580C" />
          <circle cx="50" cy="54" r="24" fill="#FBBF24" />
          <circle cx="41" cy="49" r="3.8" fill="#1E293B" />
          <circle cx="59" cy="49" r="3.8" fill="#1E293B" />
          <polygon points="50,60 45,54 55,54" fill="#7C2D12" />
          <path d="M42 64 Q50 70 58 64" fill="none" stroke="#7C2D12" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case 'kambing':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M36 26 Q32 14 24 20" fill="none" stroke="#A8A29E" strokeWidth="6" strokeLinecap="round" />
          <path d="M64 26 Q68 14 76 20" fill="none" stroke="#A8A29E" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="50" cy="56" rx="25" ry="27" fill="#F5F5F4" stroke="#D6D3D1" strokeWidth="2" />
          <circle cx="40" cy="50" r="3.8" fill="#1E293B" />
          <circle cx="60" cy="50" r="3.8" fill="#1E293B" />
          <path d="M44 65 Q50 70 56 65" fill="none" stroke="#57534E" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    // Sea Creatures
    case 'badut':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <polygon points="22,50 8,36 8,64" fill="#F97316" />
          <ellipse cx="54" cy="50" rx="32" ry="23" fill={colorHex || '#F97316'} />
          <path d="M42 29 Q46 50 42 71" stroke="#FFFFFF" strokeWidth="9" fill="none" />
          <path d="M64 31 Q68 50 64 69" stroke="#FFFFFF" strokeWidth="8" fill="none" />
          <circle cx="72" cy="45" r="4" fill="#1E293B" />
          <path d="M72 56 Q78 59 83 56" fill="none" stroke="#7C2D12" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'lumba':
      return <CartoonCharacter id="lumba" className={className} />;
    case 'paus':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M20 62 C20 34 78 30 84 56 C86 68 74 76 52 76 C30 76 20 70 20 62 Z" fill={colorHex || '#2563EB'} />
          <path d="M22 64 Q12 52 8 56 Q14 66 8 74 Q16 74 24 66 Z" fill="#1D4ED8" />
          <path d="M36 74 Q58 76 76 66 Q60 60 36 66 Z" fill="#DBEAFE" />
          <circle cx="68" cy="52" r="3.5" fill="#0F172A" />
          <path d="M48 34 Q44 20 36 22 M52 34 Q56 20 64 22" fill="none" stroke="#93C5FD" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'buntal':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="52" r="28" fill={colorHex || '#FACC15'} />
          <circle cx="50" cy="52" r="32" fill="none" stroke="#EAB308" strokeWidth="5" strokeDasharray="3 8" />
          <circle cx="40" cy="47" r="4.5" fill="#1E293B" />
          <circle cx="60" cy="47" r="4.5" fill="#1E293B" />
          <circle cx="50" cy="58" r="4" fill="#EA580C" />
        </svg>
      );
    case 'kudalaut':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M52 22 C66 22 68 38 56 46 C44 54 64 68 54 80 C48 86 38 82 42 74" fill="none" stroke="#FB7185" strokeWidth="14" strokeLinecap="round" />
          <circle cx="56" cy="30" r="10" fill="#FB7185" />
          <path d="M64 30 L76 32" stroke="#FB7185" strokeWidth="5" strokeLinecap="round" />
          <circle cx="58" cy="28" r="2.5" fill="#1E293B" />
        </svg>
      );
    case 'penyu':
      return <CartoonCharacter id="penyu" className={className} />;
    case 'gurita':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="42" r="24" fill="#A855F7" />
          <path d="M28 62 Q22 82 32 82 M42 64 Q38 86 48 84 M58 64 Q62 86 52 84 M72 62 Q78 82 68 82" fill="none" stroke="#9333EA" strokeWidth="8" strokeLinecap="round" />
          <circle cx="42" cy="40" r="4" fill="#1E293B" />
          <circle cx="58" cy="40" r="4" fill="#1E293B" />
          <path d="M44 50 Q50 55 56 50" fill="none" stroke="#581C87" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'kepiting':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="24" cy="34" r="10" fill={colorHex || '#EF4444'} />
          <circle cx="76" cy="34" r="10" fill={colorHex || '#EF4444'} />
          <ellipse cx="50" cy="60" rx="28" ry="20" fill={colorHex || '#EF4444'} />
          <circle cx="40" cy="44" r="4" fill="#1E293B" />
          <circle cx="60" cy="44" r="4" fill="#1E293B" />
          <path d="M42 64 Q50 70 58 64" fill="none" stroke="#7F1D1D" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'bintanglaut':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M50 14 L60 38 L86 40 L66 57 L72 84 L50 70 L28 84 L34 57 L14 40 L40 38 Z" fill="#F59E0B" stroke="#D97706" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="43" cy="48" r="3.2" fill="#1E293B" />
          <circle cx="57" cy="48" r="3.2" fill="#1E293B" />
          <path d="M44 57 Q50 62 56 57" fill="none" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'ubur':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M24 50 C24 22 76 22 76 50 Z" fill="#EC4899" />
          <path d="M34 52 Q30 76 38 84 M50 52 Q54 76 48 86 M66 52 Q70 76 62 84" fill="none" stroke="#F472B6" strokeWidth="5" strokeLinecap="round" />
          <circle cx="42" cy="39" r="3.5" fill="#1E293B" />
          <circle cx="58" cy="39" r="3.5" fill="#1E293B" />
        </svg>
      );

    // Everyday Objects & Fruits
    case 'apel':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M50 26 Q54 12 68 14 Q62 28 50 26 Z" fill="#22C55E" />
          <rect x="47" y="16" width="6" height="14" rx="3" fill="#78350F" />
          <path d="M50 30 C32 24 20 40 24 62 C28 80 42 86 50 82 C58 86 72 80 76 62 C80 40 68 24 50 30 Z" fill="#EF4444" />
          <ellipse cx="37" cy="44" rx="5" ry="9" transform="rotate(-20 37 44)" fill="#FCA5A5" fillOpacity="0.6" />
        </svg>
      );
    case 'jeruk':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M52 22 Q64 10 72 18 Q62 28 52 22 Z" fill="#22C55E" />
          <circle cx="50" cy="56" r="29" fill="#F97316" />
          <circle cx="39" cy="44" r="6" fill="#FDBA74" fillOpacity="0.55" />
        </svg>
      );
    case 'pisang':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M24 68 C42 84 74 72 80 30 C82 22 74 20 70 28 C64 56 44 64 26 56 C18 54 18 64 24 68 Z" fill="#FACC15" stroke="#EAB308" strokeWidth="2.5" />
        </svg>
      );
    case 'bola':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="32" fill="#F8FAFC" stroke="#334155" strokeWidth="3" />
          <polygon points="50,34 64,45 58,62 42,62 36,45" fill="#1E293B" />
          <path d="M50 18 V34 M64 45 L80 40 M58 62 L68 76 M42 62 L32 76 M36 45 L20 40" stroke="#1E293B" strokeWidth="3" />
        </svg>
      );
    case 'buku':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <rect x="22" y="20" width="56" height="62" rx="8" fill="#3B82F6" />
          <rect x="28" y="26" width="44" height="46" rx="4" fill="#FFFFFF" />
          <rect x="34" y="36" width="32" height="6" rx="3" fill="#93C5FD" />
          <rect x="34" y="48" width="24" height="6" rx="3" fill="#CBD5E1" />
        </svg>
      );
    case 'cangkir':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M70 42 H78 C86 42 86 64 78 64 H70" fill="none" stroke="#F43F5E" strokeWidth="6" />
          <path d="M26 36 H70 V64 C70 76 60 82 48 82 C36 82 26 76 26 64 Z" fill="#FB7185" />
          <ellipse cx="48" cy="36" rx="22" ry="6" fill="#FFE4E6" />
        </svg>
      );
    case 'daun':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M24 78 C24 38 52 20 80 22 C80 54 62 78 24 78 Z" fill="#22C55E" />
          <path d="M20 82 L68 34" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'ember':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M30 34 C30 16 70 16 70 34" fill="none" stroke="#64748B" strokeWidth="4" />
          <polygon points="26,34 74,34 66,82 34,82" fill="#0EA5E9" />
          <ellipse cx="50" cy="34" rx="24" ry="6" fill="#38BDF8" />
        </svg>
      );
    case 'ikan':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <polygon points="22,50 8,36 8,64" fill="#06B6D4" />
          <ellipse cx="56" cy="50" rx="30" ry="20" fill="#22D3EE" />
          <circle cx="72" cy="46" r="4" fill="#1E293B" />
        </svg>
      );
    case 'lampu':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M50 18 C34 18 26 30 28 44 C30 54 38 58 38 66 H62 C62 58 70 54 72 44 C74 30 66 18 50 18 Z" fill="#FDE047" />
          <rect x="40" y="68" width="20" height="12" rx="4" fill="#64748B" />
        </svg>
      );
    case 'matahari':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="22" fill="#FACC15" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="#F59E0B" strokeWidth="8" strokeDasharray="4 10" strokeLinecap="round" />
        </svg>
      );
    case 'topi':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M26 56 C26 30 74 30 74 56 Z" fill="#3B82F6" />
          <path d="M18 56 H88 Q74 64 20 62 Z" fill="#1D4ED8" />
        </svg>
      );
    case 'roket':
      return <CartoonCharacter id="roket" className={className} />;
    case 'planet':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="26" fill="#8B5CF6" />
          <ellipse cx="50" cy="52" rx="42" ry="11" transform="rotate(-18 50 52)" fill="none" stroke="#38BDF8" strokeWidth="6" />
        </svg>
      );
    case 'bintang':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M50 14 L61 38 L88 41 L68 59 L73 86 L50 73 L27 86 L32 59 L12 41 L39 38 Z" fill="#FACC15" stroke="#EA580C" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );

    // Shapes
    case 'lingkaran':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="34" fill={colorHex || '#F43F5E'} stroke="#FFFFFF" strokeWidth="4" />
        </svg>
      );
    case 'segitiga':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <polygon points="50,14 86,82 14,82" fill={colorHex || '#F59E0B'} stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
        </svg>
      );
    case 'persegi':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <rect x="18" y="18" width="64" height="64" rx="10" fill={colorHex || '#3B82F6'} stroke="#FFFFFF" strokeWidth="4" />
        </svg>
      );
    case 'persegi_panjang':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <rect x="10" y="28" width="80" height="44" rx="8" fill={colorHex || '#10B981'} stroke="#FFFFFF" strokeWidth="4" />
        </svg>
      );
    case 'hati':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M50 84 C50 84 14 60 14 36 C14 22 25 14 36 14 C44 14 50 20 50 26 C50 20 56 14 64 14 C75 14 86 22 86 36 C86 60 50 84 50 84 Z" fill={colorHex || '#EC4899'} stroke="#FFFFFF" strokeWidth="4" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="32" fill="#FACC15" />
        </svg>
      );
  }
};

export const VisualTokenView: React.FC<{ token: VisualToken; size?: 'sm' | 'md' | 'lg' }> = ({
  token,
  size = 'md',
}) => {
  const iconCls = size === 'sm' ? 'w-11 h-11' : size === 'lg' ? 'w-24 h-24' : 'w-16 h-16';

  if (token.kind === 'color') {
    return (
      <div className="flex flex-col items-center justify-center">
        <div
          className="w-16 h-16 rounded-full border-4 border-white shadow-md"
          style={{ backgroundColor: token.colorHex || '#EF4444' }}
        />
      </div>
    );
  }

  if (token.kind === 'number') {
    return (
      <span className="font-display text-4xl sm:text-5xl font-bold text-amber-600 tabular-nums drop-shadow-sm">
        {token.label}
      </span>
    );
  }

  if (token.kind === 'letter') {
    return (
      <span className="font-display text-5xl font-bold text-rose-600 drop-shadow-sm">
        {token.label}
      </span>
    );
  }

  if (token.kind === 'syllable') {
    return (
      <span className="font-display text-2xl sm:text-3xl font-bold text-pink-600 tracking-wide">
        {token.label}
      </span>
    );
  }

  if (token.kind === 'count_items') {
    const count = token.count || 1;
    return (
      <div className="flex flex-wrap items-center justify-center gap-2 max-w-[240px]">
        {Array.from({ length: count }).map((_, i) => (
          <ItemSvgIcon key={i} itemKey={token.key} className="w-10 h-10" />
        ))}
      </div>
    );
  }

  if (token.kind === 'addition') {
    const a = token.addA || 1;
    const b = token.addB || 1;
    return (
      <div className="flex items-center justify-center gap-2 flex-wrap">
        <div className="flex flex-wrap justify-center gap-1 max-w-[110px] bg-white/80 rounded-2xl p-2 border border-amber-200">
          {Array.from({ length: a }).map((_, i) => (
            <ItemSvgIcon key={`a-${i}`} itemKey={token.key} className="w-7 h-7" />
          ))}
        </div>
        <span className="font-display text-3xl font-bold text-orange-600">+</span>
        <div className="flex flex-wrap justify-center gap-1 max-w-[110px] bg-white/80 rounded-2xl p-2 border border-amber-200">
          {Array.from({ length: b }).map((_, i) => (
            <ItemSvgIcon key={`b-${i}`} itemKey={token.key} className="w-7 h-7" />
          ))}
        </div>
      </div>
    );
  }

  if (token.kind === 'size') {
    const isBig = token.sizeVariant === 'big' || token.sizeVariant === 'long';
    const cls = isBig ? 'w-24 h-24 scale-110' : 'w-10 h-10 scale-90';
    return (
      <div className="h-24 flex items-center justify-center">
        <ItemSvgIcon itemKey={token.key} className={cls} />
      </div>
    );
  }

  if (token.kind === 'pattern' && token.patternItems) {
    return (
      <div className="flex items-center justify-center gap-2 flex-wrap">
        {token.patternItems.map((shapeKey, idx) => (
          <div key={idx} className="w-11 h-11 bg-white rounded-xl p-1.5 shadow-sm border border-indigo-100">
            <ItemSvgIcon itemKey={shapeKey} className="w-full h-full" />
          </div>
        ))}
        <div className="w-11 h-11 bg-indigo-100 rounded-xl flex items-center justify-center border-2 border-dashed border-indigo-400 font-display text-xl font-bold text-indigo-600">
          ?
        </div>
      </div>
    );
  }

  return <ItemSvgIcon itemKey={token.key} className={iconCls} colorHex={token.colorHex} />;
};

export const PuzzlePieceArt: React.FC<{
  theme: 'rocket' | 'planet';
  pieceIndex: number; // 0: top-left, 1: top-right, 2: bottom-left, 3: bottom-right
}> = ({ theme, pieceIndex }) => {
  const viewBoxes = ['0 0 100 100', '100 0 100 100', '0 100 100 100', '100 100 100 100'];
  const vb = viewBoxes[pieceIndex] || viewBoxes[0];

  return (
    <svg viewBox={vb} className="w-full h-full block">
      <rect width="200" height="200" fill={theme === 'rocket' ? '#1E1B4B' : '#0F172A'} />
      <circle cx="30" cy="30" r="4" fill="#FDE047" />
      <circle cx="170" cy="40" r="5" fill="#93C5FD" />
      <circle cx="35" cy="170" r="4" fill="#FFFFFF" />
      <circle cx="165" cy="160" r="5" fill="#F9A8D4" />
      {theme === 'rocket' ? (
        <g>
          {/* Rocket spanning all 4 quadrants */}
          <path d="M100 22 C136 52 138 112 124 150 L76 150 C62 112 64 52 100 22 Z" fill="#F8FAFC" />
          <path d="M100 22 C118 36 125 56 129 72 L71 72 C75 56 82 36 100 22 Z" fill="#EF4444" />
          <path d="M74 146 L42 174 L68 116 Z" fill="#EF4444" />
          <path d="M126 146 L158 174 L132 116 Z" fill="#EF4444" />
          <path d="M84 150 Q100 192 116 150 Z" fill="#FACC15" />
          <circle cx="100" cy="100" r="24" fill="#38BDF8" stroke="#0284C7" strokeWidth="6" />
          <circle cx="92" cy="92" r="6" fill="#FFFFFF" />
        </g>
      ) : (
        <g>
          {/* Ringed Planet spanning all 4 quadrants */}
          <ellipse
            cx="100"
            cy="100"
            rx="84"
            ry="24"
            transform="rotate(-18 100 100)"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="16"
          />
          <circle cx="100" cy="100" r="52" fill="#F59E0B" />
          <circle cx="82" cy="88" r="7" fill="#1E293B" />
          <circle cx="118" cy="88" r="7" fill="#1E293B" />
          <path d="M84 112 Q100 128 116 112" fill="none" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          <path
            d="M22 124 Q100 164 178 76"
            fill="none"
            stroke="#A5F3FC"
            strokeWidth="14"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
};
