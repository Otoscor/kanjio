/**
 * GraphView - Simple and stable graph view
 * Uses Reanimated + Gesture Handler for smooth panning with momentum
 */

import { kanjiMap, radicalMap } from '@/data';
import { radicalCategories } from '@/data/radicalStages';
import { katakanaToHiragana } from '@/lib/japanese';
import { borderRadius, graphNode as nodeConfig, spacing, typography } from '@/lib/theme';
import { useThemeColors } from '@/lib/useThemeColors';
import { GraphNode, useGraphStore } from '@/stores/graphStore';
import { useProgressStore } from '@/stores/progressStore';
import { useRouter } from 'expo-router';
import { ChevronRight, RotateCcw } from 'lucide-react-native';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { Gesture, GestureDetector, GestureType } from 'react-native-gesture-handler';
import Reanimated, {
  Easing,
  runOnJS,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withDecay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming
} from 'react-native-reanimated';
import Svg, { Line } from 'react-native-svg';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const CENTER_X = SCREEN_WIDTH / 2;
const CENTER_Y = SCREEN_HEIGHT / 2 - 120;

interface NodeProps {
  node: GraphNode;
  nodeId: string;
  isSelected: boolean;
  onSingleTap: (nodeId: string) => void;
  onDoubleTap: (nodeId: string) => void;
  offsetX: number;
  offsetY: number;
  scale: number;
  colors: ReturnType<typeof useThemeColors>;
  mountDelay: number; // stagger delay in ms
}

// Stable selector for progress store
const createProgressSelector = (character: string, type: string) =>
  (s: { progress: Record<string, unknown> }) => type === 'kanji' ? !!s.progress[character] : false;

const GraphNodeComponent: React.FC<NodeProps> = React.memo(({
  node,
  nodeId,
  isSelected,
  onSingleTap,
  onDoubleTap,
  offsetX,
  offsetY,
  scale,
  colors,
  mountDelay,
}) => {
  const isRadical = node.type === 'radical';
  const config = isRadical ? nodeConfig.radical : nodeConfig.kanji;

  // Get kanji data for korean_reading (음)
  const kanjiData = node.type === 'kanji' ? kanjiMap.get(node.character) : undefined;

  // Check if kanji is being learned (has progress entry) — stable selector
  const progressSelector = useMemo(
    () => createProgressSelector(node.character, node.type),
    [node.character, node.type]
  );
  const isLearning = useProgressStore(progressSelector);

  // Determine colors based on type and learning status
  let bgColor: string;
  let nodeBorderColor: string;

  if (isRadical) {
    bgColor = colors.radicalBg;
    nodeBorderColor = colors.radicalBorder;
  } else {
    if (isLearning) {
      bgColor = colors.kanjiLearning.bg;
      nodeBorderColor = colors.kanjiLearning.border;
    } else {
      bgColor = colors.kanjiUnlearned.bg;
      nodeBorderColor = colors.kanjiUnlearned.border;
    }
  }

  const borderColor = isSelected ? colors.accent : nodeBorderColor;

  // Committed position: tracks store position with spring animation
  const committedX = useSharedValue(node.x);
  const committedY = useSharedValue(node.y);

  // Mount animation
  const mountOpacity = useSharedValue(0);
  const mountScale = useSharedValue(0.5);

  // Tap bounce
  const tapScale = useSharedValue(1);

  // Selection pulse
  const pulseScale = useSharedValue(1);

  // Gesture handling - tap detection
  const lastTapTime = useRef(0);
  const DOUBLE_TAP_DELAY = 300;

  const handlePress = useCallback(() => {
    const now = Date.now();
    const timeSinceLastTap = now - lastTapTime.current;

    if (timeSinceLastTap < DOUBLE_TAP_DELAY) {
      lastTapTime.current = 0;
      onDoubleTap(nodeId);
    } else {
      lastTapTime.current = now;
      setTimeout(() => {
        if (lastTapTime.current === now) {
          onSingleTap(nodeId);
        }
      }, DOUBLE_TAP_DELAY);
    }
  }, [nodeId, onSingleTap, onDoubleTap]);

  // Idle float animation — unique phase per node via seeded delay
  const floatY = useSharedValue(0);
  const floatDuration = 2500 + (nodeId.charCodeAt(nodeId.length - 1) % 5) * 300; // 2500~3700ms
  const floatAmplitude = 1.5 + (nodeId.charCodeAt(0) % 3) * 0.5; // 1.5~2.5px

  // Fade in on mount with stagger delay + start float
  useEffect(() => {
    const startAnimation = () => {
      mountOpacity.value = withSpring(1, { damping: 15, stiffness: 100 });
      mountScale.value = withSpring(1, { damping: 12, stiffness: 100 });
    };
    if (mountDelay > 0) {
      setTimeout(startAnimation, mountDelay);
    } else {
      startAnimation();
    }

    // Start float with a random-ish initial delay for phase offset
    const initialDelay = (nodeId.charCodeAt(1) ?? 0) % 7 * 200;
    const timingConfig = { duration: floatDuration, easing: Easing.inOut(Easing.sin) };
    setTimeout(() => {
      floatY.value = withRepeat(
        withSequence(
          withTiming(floatAmplitude, timingConfig),
          withTiming(-floatAmplitude, timingConfig),
        ),
        -1, // infinite
        true,
      );
    }, initialDelay);
  }, []);

  // Selection pulse: gentle repeating scale when selected
  useEffect(() => {
    if (isSelected) {
      pulseScale.value = withRepeat(
        withSequence(
          withTiming(1.05, { duration: 800, easing: Easing.inOut(Easing.sin) }),
          withTiming(1.0, { duration: 800, easing: Easing.inOut(Easing.sin) }),
        ),
        -1,
        true,
      );
    } else {
      pulseScale.value = withTiming(1, { duration: 200 });
    }
  }, [isSelected]);

  // Sync committed position when node.x/y changes from store — animate with spring
  useEffect(() => {
    committedX.value = withSpring(node.x, { damping: 20, stiffness: 150 });
    committedY.value = withSpring(node.y, { damping: 20, stiffness: 150 });
  }, [node.x, node.y]);

  // Tap gesture for selection/expansion with bounce
  const tapGesture = useMemo(() =>
    Gesture.Tap()
      .maxDuration(300)
      .onEnd(() => {
        'worklet';
        tapScale.value = withSequence(
          withTiming(0.9, { duration: 60 }),
          withSpring(1, { damping: 12, stiffness: 300 }),
        );
        runOnJS(handlePress)();
      }),
    [handlePress]
  );

  // Base position (center of canvas + offset, minus half of node size for centering)
  const baseX = CENTER_X + offsetX - config.width / 2;
  const baseY = CENTER_Y + offsetY - config.height / 2;

  // Animated style for the node
  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: mountOpacity.value,
      transform: [
        { translateX: committedX.value * scale },
        { translateY: committedY.value * scale + floatY.value },
        { scale: mountScale.value * tapScale.value * pulseScale.value * scale },
      ],
      zIndex: 1,
    };
  }, [scale]);

  return (
    <GestureDetector gesture={tapGesture}>
      <Reanimated.View
        style={[
          styles.node,
          {
            left: baseX,
            top: baseY,
            width: config.width,
            height: config.height,
            backgroundColor: bgColor,
            borderColor: borderColor,
            borderWidth: isSelected ? 2.5 : config.borderWidth,
            borderRadius: config.borderRadius,
          },
          animatedStyle,
        ]}
      >
        <View style={styles.nodeContent}>
          <Text
            style={[
              styles.nodeCharacter,
              { fontSize: isRadical ? typography.size.radicalNode : typography.size.kanjiNode, color: colors.text },
            ]}
          >
            {node.character}
          </Text>
          <Text style={[styles.nodeMeaning, { color: colors.textSub }]} numberOfLines={1}>
            {node.meaning.split(',')[0]}{kanjiData?.korean_reading ? ` ${kanjiData.korean_reading}` : ''}
          </Text>
        </View>
      </Reanimated.View>
    </GestureDetector>
  );
});

export const GraphView: React.FC = () => {
  const router = useRouter();
  const colors = useThemeColors();
  const {
    nodes,
    edges,
    selectedNodeId,
    expandedNodeIds,
    initializeWithRadicals,
    selectNode,
    expandNode,
    prepareCollapse,
    finishCollapse,
    resetGraph,
  } = useGraphStore();

  // Category selection state
  const [selectedCategory, setSelectedCategory] = useState(radicalCategories[0].id);

  // Shared values for smooth panning with momentum
  const offsetX = useSharedValue(0);
  const offsetY = useSharedValue(0);
  const savedOffsetX = useSharedValue(0);
  const savedOffsetY = useSharedValue(0);

  // Shared values for pinch zoom
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);

  // React state for rendering (derived from shared values)
  const [renderOffset, setRenderOffset] = useState({ x: 0, y: 0 });
  const [renderScale, setRenderScale] = useState(1);

  const nodeClickedRef = useRef(false);

  // Ref for canvas pan gesture
  const canvasPanGestureRef = useRef<GestureType | undefined>(undefined);

  // Track known node IDs for stagger animation on new nodes
  const knownNodeIds = useRef(new Set<string>());

  // Sync known node IDs after each render
  useEffect(() => {
    knownNodeIds.current = new Set(nodes.map(n => n.id));
  }, [nodes]);

  // O(1) node lookup map for edge rendering
  const nodesMap = useMemo(() => {
    const map = new Map<string, GraphNode>();
    for (const node of nodes) {
      map.set(node.id, node);
    }
    return map;
  }, [nodes]);

  // Initialize with first category radicals
  useEffect(() => {
    if (nodes.length === 0) {
      const category = radicalCategories[0];
      const categoryRadicals = category.radicals
        .map(char => radicalMap.get(char))
        .filter((r): r is NonNullable<typeof r> => r !== undefined);
      initializeWithRadicals(categoryRadicals);
    }
  }, []);

  // Handle category change
  const handleCategoryChange = useCallback((categoryId: string) => {
    setSelectedCategory(categoryId);
    const category = radicalCategories.find(c => c.id === categoryId);
    if (category) {
      offsetX.value = 0;
      offsetY.value = 0;
      savedOffsetX.value = 0;
      savedOffsetY.value = 0;
      scale.value = 1;
      savedScale.value = 1;
      setRenderOffset({ x: 0, y: 0 });
      setRenderScale(1);

      resetGraph();
      const categoryRadicals = category.radicals
        .map(char => radicalMap.get(char))
        .filter((r): r is NonNullable<typeof r> => r !== undefined);
      initializeWithRadicals(categoryRadicals);
    }
  }, [resetGraph, initializeWithRadicals, offsetX, offsetY, savedOffsetX, savedOffsetY, scale, savedScale]);

  // Stable gesture handlers that take nodeId as argument
  const handleNodeSingleTap = useCallback(
    (nodeId: string) => {
      nodeClickedRef.current = true;
      selectNode(nodeId);
    },
    [selectNode]
  );

  // Collapse animation duration (matches spring ~300ms)
  const COLLAPSE_ANIM_DURATION = 300;

  const handleNodeDoubleTap = useCallback(
    (nodeId: string) => {
      nodeClickedRef.current = true;
      if (expandedNodeIds.has(nodeId)) {
        // Two-phase collapse: animate to parent, then remove
        prepareCollapse(nodeId);
        setTimeout(() => finishCollapse(nodeId), COLLAPSE_ANIM_DURATION);
      } else {
        expandNode(nodeId);
      }
    },
    [expandedNodeIds, expandNode, prepareCollapse, finishCollapse]
  );

  const handleDetailPress = useCallback(() => {
    const node = nodesMap.get(selectedNodeId ?? '');
    if (node && node.type === 'kanji') {
      router.push(`/kanji/${node.character}`);
    }
  }, [selectedNodeId, nodesMap, router]);

  // Throttled render state sync — max ~30fps for edge/node positioning
  const lastRenderSyncTime = useRef(0);
  const updateRenderState = useCallback((x: number, y: number, s: number) => {
    const now = Date.now();
    if (now - lastRenderSyncTime.current < 32) return;
    lastRenderSyncTime.current = now;
    setRenderOffset({ x, y });
    setRenderScale(s);
  }, []);

  // Sync shared values to React state (throttled)
  useAnimatedReaction(
    () => ({ x: offsetX.value, y: offsetY.value, s: scale.value }),
    (current) => {
      runOnJS(updateRenderState)(current.x, current.y, current.s);
    },
    [offsetX, offsetY, scale]
  );

  // Handle tap on empty space to deselect
  const handleCanvasTap = useCallback(() => {
    if (!nodeClickedRef.current) {
      selectNode(null);
    }
    nodeClickedRef.current = false;
  }, [selectNode]);

  // Pan gesture with momentum (withDecay)
  const PAN_DAMPING = 0.6;

  const panGesture = Gesture.Pan()
    .withRef(canvasPanGestureRef)
    .minDistance(10)
    .onStart(() => {
      savedOffsetX.value = offsetX.value;
      savedOffsetY.value = offsetY.value;
    })
    .onUpdate((event) => {
      offsetX.value = savedOffsetX.value + event.translationX * PAN_DAMPING;
      offsetY.value = savedOffsetY.value + event.translationY * PAN_DAMPING;
    })
    .onEnd((event) => {
      offsetX.value = withDecay({
        velocity: event.velocityX * PAN_DAMPING,
        deceleration: 0.995,
      });
      offsetY.value = withDecay({
        velocity: event.velocityY * PAN_DAMPING,
        deceleration: 0.995,
      });
    });

  // Pinch gesture for zoom
  const pinchGesture = Gesture.Pinch()
    .onStart(() => {
      savedScale.value = scale.value;
    })
    .onUpdate((event) => {
      scale.value = Math.min(Math.max(savedScale.value * event.scale, 0.5), 3.0);
    });

  // Tap gesture for deselecting nodes when tapping empty space
  const tapGesture = Gesture.Tap()
    .maxDuration(300)
    .onEnd(() => {
      runOnJS(handleCanvasTap)();
    });

  // Combine gestures: pinch + (tap racing with pan)
  const composedGesture = Gesture.Simultaneous(
    pinchGesture,
    Gesture.Race(tapGesture, panGesture)
  );

  // Animated style for the canvas container
  const animatedCanvasStyle = useAnimatedStyle(() => ({
    flex: 1,
  }));

  const selectedNode = selectedNodeId ? nodesMap.get(selectedNodeId) ?? null : null;

  const handleReset = useCallback(() => {
    const category = radicalCategories.find(c => c.id === selectedCategory);
    if (category) {
      resetGraph();
      offsetX.value = 0;
      offsetY.value = 0;
      savedOffsetX.value = 0;
      savedOffsetY.value = 0;
      scale.value = 1;
      savedScale.value = 1;
      setRenderOffset({ x: 0, y: 0 });
      setRenderScale(1);
      const categoryRadicals = category.radicals
        .map(char => radicalMap.get(char))
        .filter((r): r is NonNullable<typeof r> => r !== undefined);
      initializeWithRadicals(categoryRadicals);
    }
  }, [resetGraph, initializeWithRadicals, selectedCategory, offsetX, offsetY, savedOffsetX, savedOffsetY, scale, savedScale]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Category Tabs */}
      <View style={[styles.tabContainer, { backgroundColor: colors.backgroundSecondary, borderBottomColor: colors.divider }]}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabScrollContent}
        >
          {radicalCategories.map((category) => (
            <View key={category.id} style={styles.tabWrapper}>
              <TouchableOpacity
                style={styles.tab}
                onPress={() => handleCategoryChange(category.id)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.tabText,
                    { color: colors.textSub },
                    selectedCategory === category.id && [styles.tabTextActive, { color: colors.accent }]
                  ]}
                >
                  {category.name}
                </Text>
              </TouchableOpacity>
              {selectedCategory === category.id && (
                <View style={[styles.tabIndicator, { backgroundColor: colors.accent }]} />
              )}
            </View>
          ))}
        </ScrollView>
      </View>

      <GestureDetector gesture={composedGesture}>
        <Reanimated.View style={[styles.graphContainer, animatedCanvasStyle]}>
          {/* SVG Edges */}
          <Svg style={StyleSheet.absoluteFill}>
            {edges.map((edge, index) => {
              const source = nodesMap.get(edge.source);
              const target = nodesMap.get(edge.target);
              if (!source || !target) return null;

              const isActive = selectedNodeId === edge.source || selectedNodeId === edge.target;

              return (
                <Line
                  key={`edge-${index}`}
                  x1={CENTER_X + renderOffset.x + source.x * renderScale}
                  y1={CENTER_Y + renderOffset.y + source.y * renderScale}
                  x2={CENTER_X + renderOffset.x + target.x * renderScale}
                  y2={CENTER_Y + renderOffset.y + target.y * renderScale}
                  stroke={isActive ? colors.edgeActive : colors.edgeDefault}
                  strokeWidth={isActive ? 2 : 1}
                />
              );
            })}
          </Svg>

          {/* Nodes */}
          {nodes.map((node) => {
            // Calculate stagger delay: only for newly added nodes
            let mountDelay = 0;
            if (!knownNodeIds.current.has(node.id)) {
              // Find index among new nodes for stagger
              const newNodes = nodes.filter(n => !knownNodeIds.current.has(n.id));
              const newIndex = newNodes.indexOf(node);
              mountDelay = newIndex * 50; // 50ms stagger
            }
            return (
              <GraphNodeComponent
                key={node.id}
                node={node}
                nodeId={node.id}
                isSelected={selectedNodeId === node.id}
                onSingleTap={handleNodeSingleTap}
                onDoubleTap={handleNodeDoubleTap}
                offsetX={renderOffset.x}
                offsetY={renderOffset.y}
                scale={renderScale}
                colors={colors}
                mountDelay={mountDelay}
              />
            );
          })}
        </Reanimated.View>
      </GestureDetector>

      {/* Selected node info - floating container */}
      {selectedNode && (
        <View style={[styles.selectedNodeContainer, { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider }]}>
          <Text style={[styles.selectedNodeCharacter, { color: colors.text }]}>{selectedNode.character}</Text>
          <View style={styles.selectedNodeDetails}>
            <Text style={[styles.selectedNodeMeaning, { color: colors.text }]} numberOfLines={1}>
              {selectedNode.type === 'kanji' && (() => {
                const kanjiData = kanjiMap.get(selectedNode.character);
                if (kanjiData?.korean_reading) {
                  return `${selectedNode.meaning} ${kanjiData.korean_reading}`;
                }
                return selectedNode.meaning;
              })() || selectedNode.meaning}
            </Text>
            {selectedNode.type === 'kanji' && (() => {
              const kanjiData = kanjiMap.get(selectedNode.character);
              return kanjiData ? (
                <View style={styles.readingsRow}>
                  <Text style={[styles.readingText, { color: colors.textSub }]} numberOfLines={1}>
                    음: {kanjiData.onyomi.length > 0 ? kanjiData.onyomi.map(katakanaToHiragana).join(', ') : '-'}
                  </Text>
                  <Text style={[styles.readingText, { color: colors.textSub }]} numberOfLines={1}>
                    훈: {kanjiData.kunyomi.length > 0 ? kanjiData.kunyomi.join(', ') : '-'}
                  </Text>
                </View>
              ) : null;
            })()}
          </View>
          {selectedNode.type === 'kanji' && (
            <TouchableOpacity
              style={styles.detailButton}
              onPress={handleDetailPress}
              activeOpacity={0.8}
            >
              <ChevronRight size={20} color="#FFFFFF" />
            </TouchableOpacity>
          )}
        </View>
      )}

      {/* Reset button - fixed bottom right */}
      <TouchableOpacity
        style={[styles.resetButton, { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider }]}
        onPress={handleReset}
        activeOpacity={0.8}
      >
        <RotateCcw size={20} color={colors.text} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabContainer: {
    borderBottomWidth: 1,
  },
  tabScrollContent: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    gap: spacing.sm,
    height: 44,
  },
  tabWrapper: {
    position: 'relative',
    height: '100%',
  },
  tab: {
    height: '100%',
    paddingHorizontal: spacing.md,
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  tabIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
  },
  tabText: {
    fontSize: typography.size.body,
    fontWeight: typography.weight.medium,
  },
  tabTextActive: {
    fontWeight: typography.weight.semibold,
  },
  graphContainer: {
    flex: 1,
    overflow: 'hidden',
  },
  node: {
    position: 'absolute',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  nodeContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeCharacter: {
    fontWeight: '600',
  },
  nodeMeaning: {
    fontSize: typography.size.small,
    marginTop: 1,
  },
  selectedNodeContainer: {
    position: 'absolute',
    bottom: 24,
    left: spacing.lg,
    right: spacing.lg + 48 + 24,
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  selectedNodeCharacter: {
    fontSize: 32,
    fontWeight: typography.weight.bold,
  },
  selectedNodeDetails: {
    flex: 1,
    gap: spacing.xs,
  },
  selectedNodeMeaning: {
    fontSize: typography.size.body,
    fontWeight: typography.weight.medium,
  },
  readingsRow: {
    flexDirection: 'row',
    gap: 4,
  },
  readingText: {
    fontSize: 14,
    flex: 1,
  },
  detailButton: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetButton: {
    position: 'absolute',
    bottom: 24,
    right: spacing.lg,
    width: 48,
    height: 48,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
});

export default GraphView;
