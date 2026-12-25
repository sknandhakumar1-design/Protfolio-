'use client';

import { useSyncExternalStore } from 'react';
import { sceneController } from '@/lib/scene-controller';
import type { SceneId } from '@/lib/site';

export function useActiveScene(): SceneId {
  return useSyncExternalStore(
    sceneController.subscribeActiveScene,
    sceneController.getActiveSceneId,
    () => 'top'
  );
}
