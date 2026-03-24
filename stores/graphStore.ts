/**
 * Graph Store - Zustand store for graph state management
 */

import { getKanjiByRadical, getRadicalsForKanji, kanjiMap } from '@/data';
import type { Kanji, Radical } from '@/types/kanji';
import { create } from 'zustand';

export interface GraphNode {
  id: string;
  type: 'kanji' | 'radical';
  character: string;
  meaning: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  fixed?: boolean;
  data: Kanji | Radical;
}

export interface GraphEdge {
  source: string;
  target: string;
}

interface GraphState {
  nodes: GraphNode[];
  edges: GraphEdge[];
  selectedNodeId: string | null;
  expandedNodeIds: Set<string>;

  // View state
  scale: number;
  offsetX: number;
  offsetY: number;

  // Actions
  initializeWithRadicals: (radicals: Radical[]) => void;
  selectNode: (nodeId: string | null) => void;
  addKanjiToGraph: (kanjiChar: string) => void;
  expandNode: (nodeId: string) => void;
  collapseNode: (nodeId: string) => void;
  // Two-phase collapse: move nodes to parent position, then remove after animation
  getCollapseTargets: (nodeId: string) => Set<string>;
  prepareCollapse: (nodeId: string) => void;
  finishCollapse: (nodeId: string) => void;
  setViewTransform: (scale: number, offsetX: number, offsetY: number) => void;
  resetGraph: () => void;
}

const createRadicalNode = (radical: Radical, x: number, y: number): GraphNode => ({
  id: `r_${radical.character}`,
  type: 'radical',
  character: radical.character,
  meaning: radical.meaning_ko,
  x,
  y,
  vx: 0,
  vy: 0,
  data: radical,
});

const createKanjiNode = (kanji: Kanji, x: number, y: number): GraphNode => ({
  id: `k_${kanji.character}`,
  type: 'kanji',
  character: kanji.character,
  meaning: kanji.meaning_ko,
  x,
  y,
  vx: 0,
  vy: 0,
  data: kanji,
});

// Collision resolution constants
const NODE_PADDING = 20;
const RADICAL_SIZE = { width: 96, height: 68 };
const KANJI_SIZE = { width: 80, height: 60 };

const getNodeSize = (type: 'kanji' | 'radical') =>
  type === 'radical' ? RADICAL_SIZE : KANJI_SIZE;

// Check if two nodes overlap
const nodesOverlap = (a: GraphNode, b: GraphNode): boolean => {
  const sizeA = getNodeSize(a.type);
  const sizeB = getNodeSize(b.type);

  const halfWidthA = (sizeA.width + NODE_PADDING) / 2;
  const halfHeightA = (sizeA.height + NODE_PADDING) / 2;
  const halfWidthB = (sizeB.width + NODE_PADDING) / 2;
  const halfHeightB = (sizeB.height + NODE_PADDING) / 2;

  return (
    Math.abs(a.x - b.x) < halfWidthA + halfWidthB &&
    Math.abs(a.y - b.y) < halfHeightA + halfHeightB
  );
};

// Resolve collisions using iterative relaxation
const resolveCollisions = (nodes: GraphNode[], iterations: number = 15): GraphNode[] => {
  const result = nodes.map(n => ({ ...n }));

  // Pre-cache node sizes
  const sizes = result.map(n => getNodeSize(n.type));

  for (let iter = 0; iter < iterations; iter++) {
    let hasCollision = false;

    for (let i = 0; i < result.length; i++) {
      for (let j = i + 1; j < result.length; j++) {
        const a = result[i];
        const b = result[j];

        if (!nodesOverlap(a, b)) continue;

        hasCollision = true;

        // Calculate push direction
        let dx = b.x - a.x;
        let dy = b.y - a.y;

        // Avoid zero distance
        if (dx === 0 && dy === 0) {
          dx = (Math.random() - 0.5) * 2;
          dy = (Math.random() - 0.5) * 2;
        }

        const dist = Math.sqrt(dx * dx + dy * dy);
        const sizeA = sizes[i];
        const sizeB = sizes[j];

        // Calculate minimum required distance
        const minDist = (sizeA.width + sizeB.width) / 2 + NODE_PADDING;
        const overlap = minDist - dist;

        if (overlap > 0) {
          // Push nodes apart
          const pushX = (dx / dist) * overlap * 0.5;
          const pushY = (dy / dist) * overlap * 0.5;

          // Don't move fixed nodes — mutate directly instead of spread
          if (!a.fixed) {
            a.x -= pushX;
            a.y -= pushY;
          }
          if (!b.fixed) {
            b.x += pushX;
            b.y += pushY;
          }
        }
      }
    }

    // Early exit if no collisions
    if (!hasCollision) break;
  }

  return result;
};

export const useGraphStore = create<GraphState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,
  expandedNodeIds: new Set(),
  scale: 1,
  offsetX: 0,
  offsetY: 0,

  initializeWithRadicals: (radicals: Radical[]) => {
    // Arrange radicals in a grid pattern
    const cols = Math.ceil(Math.sqrt(radicals.length));
    const spacing = 320;
    const startX = -(cols * spacing) / 2;
    const startY = -(Math.ceil(radicals.length / cols) * spacing) / 2;

    const initialNodes: GraphNode[] = radicals.map((radical, index) => {
      const col = index % cols;
      const row = Math.floor(index / cols);
      return createRadicalNode(
        radical,
        startX + col * spacing,
        startY + row * spacing
      );
    });

    // Apply collision resolution to initial layout
    const nodes = resolveCollisions(initialNodes);

    set({ nodes, edges: [], expandedNodeIds: new Set(), selectedNodeId: null });
  },

  selectNode: (nodeId: string | null) => {
    set({ selectedNodeId: nodeId });
  },

  addKanjiToGraph: (kanjiChar: string) => {
    const kanji = kanjiMap.get(kanjiChar);
    if (!kanji) return;

    const { nodes } = get();
    const existingNode = nodes.find((n) => n.id === `k_${kanji.character}`);
    if (existingNode) return;

    // Find center of current nodes or use origin
    const centerX = nodes.length > 0
      ? nodes.reduce((sum, n) => sum + n.x, 0) / nodes.length
      : 0;
    const centerY = nodes.length > 0
      ? nodes.reduce((sum, n) => sum + n.y, 0) / nodes.length
      : 0;

    // Add some offset to avoid exact center overlap
    const offset = 100;
    const angle = Math.random() * Math.PI * 2;
    const newX = centerX + Math.cos(angle) * offset;
    const newY = centerY + Math.sin(angle) * offset;

    const newNode = createKanjiNode(kanji, newX, newY);
    const allNodes = [...nodes, newNode];
    const resolvedNodes = resolveCollisions(allNodes);

    set({ nodes: resolvedNodes });
  },

  expandNode: (nodeId: string) => {
    const { nodes, edges, expandedNodeIds } = get();

    if (expandedNodeIds.has(nodeId)) return;

    const node = nodes.find((n) => n.id === nodeId);
    if (!node) return;

    const newNodes: GraphNode[] = [];
    const newEdges: GraphEdge[] = [];

    if (node.type === 'radical') {
      // Expand radical: show kanji that contain this radical
      const radical = node.data as Radical;
      const kanjiList = getKanjiByRadical(radical.character).slice(0, 8); // Limit to 8

      kanjiList.forEach((kanji, index) => {
        const existingNode = nodes.find((n) => n.id === `k_${kanji.character}`);
        if (!existingNode) {
          const angle = (index / kanjiList.length) * Math.PI * 2;
          const radius = 120;
          newNodes.push(
            createKanjiNode(
              kanji,
              node.x + Math.cos(angle) * radius,
              node.y + Math.sin(angle) * radius
            )
          );
        }
        newEdges.push({
          source: nodeId,
          target: `k_${kanji.character}`,
        });
      });
    } else {
      // Expand kanji: show radicals that compose this kanji
      const kanji = node.data as Kanji;
      const radicals = getRadicalsForKanji(kanji.character);

      radicals.forEach((radical, index) => {
        const existingNode = nodes.find((n) => n.id === `r_${radical.character}`);
        if (!existingNode) {
          const angle = (index / radicals.length) * Math.PI * 2;
          const radius = 100;
          newNodes.push(
            createRadicalNode(
              radical,
              node.x + Math.cos(angle) * radius,
              node.y + Math.sin(angle) * radius
            )
          );
        }
        newEdges.push({
          source: `r_${radical.character}`,
          target: nodeId,
        });
      });
    }

    const newExpandedNodeIds = new Set(expandedNodeIds);
    newExpandedNodeIds.add(nodeId);

    // Filter out duplicate edges
    const existingEdgeKeys = new Set(edges.map((e) => `${e.source}-${e.target}`));
    const uniqueNewEdges = newEdges.filter(
      (e) => !existingEdgeKeys.has(`${e.source}-${e.target}`) &&
             !existingEdgeKeys.has(`${e.target}-${e.source}`)
    );

    // Combine all nodes
    const allNodes = [...nodes, ...newNodes];
    const newNodeIds = new Set(newNodes.map(n => n.id));

    // Radial repulsion: push existing nodes away from expansion center
    const expansionRadius = node.type === 'radical' ? 120 : 100;
    const repulsionRadius = expansionRadius + 80; // influence zone beyond child placement
    const repulsionStrength = 1.2;

    const pushed = allNodes.map(n => {
      // Don't push the expanding node itself or newly created children
      if (n.id === nodeId || newNodeIds.has(n.id)) return n;

      const dx = n.x - node.x;
      const dy = n.y - node.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // Only push nodes within the repulsion zone
      if (dist < repulsionRadius && dist > 0) {
        // Stronger push for closer nodes, fades out at repulsionRadius
        const force = repulsionStrength * (1 - dist / repulsionRadius);
        const pushDist = expansionRadius * force;
        const nx = dx / dist;
        const ny = dy / dist;
        return { ...n, x: n.x + nx * pushDist, y: n.y + ny * pushDist };
      }
      // Nodes at exact center get pushed in a random direction
      if (dist === 0) {
        const angle = Math.random() * Math.PI * 2;
        return { ...n, x: n.x + Math.cos(angle) * expansionRadius, y: n.y + Math.sin(angle) * expansionRadius };
      }
      return n;
    });

    // Resolve remaining collisions
    const resolvedNodes = resolveCollisions(pushed);

    set({
      nodes: resolvedNodes,
      edges: [...edges, ...uniqueNewEdges],
      expandedNodeIds: newExpandedNodeIds,
    });
  },

  collapseNode: (nodeId: string) => {
    // Immediate collapse (no animation) — kept for compatibility
    const { nodes, edges, expandedNodeIds } = get();
    const newExpandedNodeIds = new Set(expandedNodeIds);
    newExpandedNodeIds.delete(nodeId);

    const nodesToRemove = get().getCollapseTargets(nodeId);

    const remainingNodes = nodes.filter((n) => !nodesToRemove.has(n.id));
    const remainingEdges = edges.filter(
      (e) =>
        !nodesToRemove.has(e.source) &&
        !nodesToRemove.has(e.target) &&
        !(e.source === nodeId || e.target === nodeId)
    );

    set({
      nodes: remainingNodes,
      edges: remainingEdges,
      expandedNodeIds: newExpandedNodeIds,
    });
  },

  getCollapseTargets: (nodeId: string): Set<string> => {
    const { edges, expandedNodeIds } = get();
    const newExpandedNodeIds = new Set(expandedNodeIds);
    newExpandedNodeIds.delete(nodeId);

    const connectedEdges = edges.filter(
      (e) => e.source === nodeId || e.target === nodeId
    );
    const connectedNodeIds = new Set(
      connectedEdges.map((e) => (e.source === nodeId ? e.target : e.source))
    );

    const nodesToRemove = new Set<string>();
    connectedNodeIds.forEach((connectedId) => {
      if (newExpandedNodeIds.has(connectedId)) return;
      const otherConnections = edges.filter(
        (e) =>
          (e.source === connectedId || e.target === connectedId) &&
          e.source !== nodeId &&
          e.target !== nodeId
      );
      if (otherConnections.length === 0) {
        nodesToRemove.add(connectedId);
      }
    });
    return nodesToRemove;
  },

  prepareCollapse: (nodeId: string) => {
    // Move collapsing nodes to parent position (animation handled by withSpring in component)
    const { nodes } = get();
    const parentNode = nodes.find(n => n.id === nodeId);
    if (!parentNode) return;

    const nodesToRemove = get().getCollapseTargets(nodeId);

    const updatedNodes = nodes.map(n => {
      if (nodesToRemove.has(n.id)) {
        return { ...n, x: parentNode.x, y: parentNode.y };
      }
      return n;
    });

    set({ nodes: updatedNodes });
  },

  finishCollapse: (nodeId: string) => {
    // Actually remove the nodes after animation completes
    get().collapseNode(nodeId);
  },

  setViewTransform: (scale: number, offsetX: number, offsetY: number) => {
    set({ scale, offsetX, offsetY });
  },

  resetGraph: () => {
    set({
      nodes: [],
      edges: [],
      selectedNodeId: null,
      expandedNodeIds: new Set(),
      scale: 1,
      offsetX: 0,
      offsetY: 0,
    });
  },
}));
