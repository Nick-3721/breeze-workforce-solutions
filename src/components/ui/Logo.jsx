import React from 'react';
import logoUrl from '../../assets/Breeze-Workforce-Solutions-Logo-Full.svg';

export default function Logo({ className = '', alt = 'Breeze Workforce Solutions Logo' }) {
  return <img src={logoUrl} alt={alt} className={className} />;
}
