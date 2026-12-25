'use client';

import dynamic from 'next/dynamic';

const AmbientCanvas = dynamic(() => import('@/components/3d/living-intelligence-canvas'), {
  ssr: false,
});

export default AmbientCanvas;
