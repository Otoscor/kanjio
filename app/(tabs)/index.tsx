import React from 'react';
import { GraphView } from '@/features/graph/GraphView';
import { ListView } from '@/features/list/ListView';
import { useViewModeStore } from '@/stores/viewModeStore';

export default function GraphScreen() {
  const viewMode = useViewModeStore((s) => s.viewMode);

  return viewMode === 'graph' ? <GraphView /> : <ListView />;
}
