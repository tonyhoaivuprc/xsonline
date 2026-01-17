
import React from 'react';
import { Advertisement } from '../types';

interface AdZoneProps {
  position: 'top' | 'sidebar' | 'bottom';
}

const AdZone: React.FC<AdZoneProps> = ({ position }) => {
  // In a real app, this would fetch from a database. 
  // We'll use localStorage or a simple constant for this demo.
  const ads: Advertisement[] = JSON.parse(localStorage.getItem('ads') || '[]');
  const activeAds = ads.filter(ad => ad.active && ad.position === position);

  if (activeAds.length === 0) {
    // Return a placeholder or empty if no ads
    return (
      <div className={`bg-slate-200 border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center text-slate-400 p-4 ${position === 'sidebar' ? 'min-h-[300px]' : 'min-h-[90px]'}`}>
        <span className="text-xs uppercase font-bold">Quảng cáo {position}</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {activeAds.map(ad => (
        <a key={ad.id} href={ad.link} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-lg shadow-sm hover:shadow-md transition">
          <img src={ad.imageUrl} alt="Advertisement" className="w-full h-auto object-cover" />
        </a>
      ))}
    </div>
  );
};

export default AdZone;
