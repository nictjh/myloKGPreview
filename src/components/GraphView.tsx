import { useRef, useCallback } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import type { GraphNode, GraphData } from '../types';

interface GraphViewProps {
  data: GraphData;
  selectedNode: GraphNode | null;
  onNodeClick: (node: GraphNode) => void;
  onNodeDrag: (node: GraphNode) => void;
  onNodeDragEnd: (node: GraphNode) => void;
  onBackgroundClick: () => void;
  linkHoverPrecision?: number;
}

export const GraphView = ({
  data,
  selectedNode,
  onNodeClick,
  onNodeDrag,
  onNodeDragEnd,
  onBackgroundClick,
  linkHoverPrecision = 8
}: GraphViewProps) => {
  const fgRef = useRef<any>(null);

  const handleNodeClick = useCallback((node: any) => {
    onNodeClick(node as GraphNode);
  }, [onNodeClick]);

  const handleNodeDrag = useCallback((node: any) => {
    onNodeDrag(node as GraphNode);
  }, [onNodeDrag]);

  const handleNodeDragEnd = useCallback((node: any) => {
    onNodeDragEnd(node as GraphNode);
  }, [onNodeDragEnd]);

  const handleBackgroundClick = useCallback(() => {
    onBackgroundClick();
  }, [onBackgroundClick]);

  const nodeCanvasObject = useCallback((node: any, ctx: CanvasRenderingContext2D, globalScale: number) => {
    const label = node.label || '';
    const fontSize = 12 / globalScale;
    const nodeSize = 5;

    let nodeColor = '#888';
    if (node.type === 'document') {
      nodeColor = '#4285f4';
    } else if (node.type === 'memory') {
      nodeColor = '#34a853';
    }

    // Highlight selected node
    if (selectedNode && selectedNode.id === node.id) {
      ctx.beginPath();
      ctx.arc(node.x, node.y, nodeSize + 2, 0, 2 * Math.PI);
      ctx.fillStyle = '#ffeb3b';
      ctx.fill();
    }

    // Draw node
    ctx.beginPath();
    ctx.arc(node.x, node.y, nodeSize, 0, 2 * Math.PI);
    ctx.fillStyle = nodeColor;
    ctx.fill();

    // Draw label
    ctx.font = `${fontSize}px Sans-Serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#333';

    const maxWidth = 100 / globalScale;
    let displayLabel = label;

    if (ctx.measureText(label).width > maxWidth) {
      let truncated = label;
      while (ctx.measureText(truncated + '...').width > maxWidth && truncated.length > 0) {
        truncated = truncated.slice(0, -1);
      }
      displayLabel = truncated + '...';
    }

    ctx.fillText(displayLabel, node.x, node.y + nodeSize + fontSize);
  }, [selectedNode]);

  const linkCanvasObject = useCallback((link: any, ctx: CanvasRenderingContext2D) => {
    const source = link.source;
    const target = link.target;

    let linkColor = 'rgba(160, 160, 160, 0.4)';
    if (link.type === 'contains') {
      linkColor = 'rgba(66, 133, 244, 0.3)';
    } else if (link.type === 'semantic') {
      linkColor = 'rgba(234, 67, 53, 0.5)';
    }

    ctx.beginPath();
    ctx.moveTo(source.x, source.y);
    ctx.lineTo(target.x, target.y);
    ctx.strokeStyle = linkColor;
    ctx.lineWidth = 1;
    ctx.stroke();
  }, []);

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <ForceGraph2D
        ref={fgRef}
        graphData={data}
        nodeId="id"
        nodeLabel={(node: any) => node.label}
        nodeCanvasObject={nodeCanvasObject}
        linkCanvasObject={linkCanvasObject}
        onNodeClick={handleNodeClick}
        onNodeDrag={handleNodeDrag}
        onNodeDragEnd={handleNodeDragEnd}
        onBackgroundClick={handleBackgroundClick}
        linkHoverPrecision={linkHoverPrecision}
        enableNodeDrag={true}
        enableZoomInteraction={true}
        enablePanInteraction={true}
        cooldownTime={3000}
        d3VelocityDecay={0.3}
      />
    </div>
  );
};
