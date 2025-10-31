import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { GraphView } from './components/GraphView';
import { Sidebar } from './components/Sidebar';
import { graphApi } from './services/graphApi';
import type { GraphNode, GraphLink, GraphData } from './types';
import './App.css';

function App() {
  const [graphData, setGraphData] = useState<GraphData>({ nodes: [], links: [] });
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [shiftPressed, setShiftPressed] = useState(false);
  const firstSelectedNodeRef = useRef<GraphNode | null>(null);

  const immutableGraphData = useMemo(() => {
    return {
      nodes: graphData.nodes.map(n => ({ ...n })),
      links: graphData.links.map(l => ({
        source: typeof l.source === 'string' ? l.source : l.source.id,
        target: typeof l.target === 'string' ? l.target : l.target.id,
        type: l.type,
        weight: l.weight,
      })),
    };
  }, [graphData]);

  // Fetch initial graph data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const data = await graphApi.fetchGraph();
        setGraphData(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load graph');
        console.error('Error fetching graph:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Track shift key for semantic link creation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Shift') {
        setShiftPressed(true);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'Shift') {
        setShiftPressed(false);
        firstSelectedNodeRef.current = null;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  const handleNodeClick = useCallback(async (node: GraphNode) => {
    if (shiftPressed) {
      // Semantic link creation mode
      if (!firstSelectedNodeRef.current) {
        firstSelectedNodeRef.current = node;
        console.log('First node selected:', node.label);
      } else if (firstSelectedNodeRef.current.id !== node.id) {
        // Create semantic link between the two nodes
        try {
          await graphApi.createLink(firstSelectedNodeRef.current.id, node.id, 'semantic');

          // Create completely new graph data object to avoid mutations
          const newLink: GraphLink = {
            source: firstSelectedNodeRef.current.id,
            target: node.id,
            type: 'semantic',
            weight: 1,
          };

          setGraphData(prev => {
            // Deep clone to prevent mutations
            const newNodes = prev.nodes.map(n => ({ ...n }));
            const newLinks = [...prev.links.map(l => ({ ...l })), newLink];

            return {
              nodes: newNodes,
              links: newLinks,
            };
          });

          console.log(`Created semantic link: ${firstSelectedNodeRef.current?.label} → ${node.label}`);
          firstSelectedNodeRef.current = null;
        } catch (err) {
          console.error('Error creating link:', err);
        }
      }
    } else {
      // Regular node selection
      setSelectedNode(node);
    }
  }, [shiftPressed]);

  const handleNodeDrag = useCallback((_node: GraphNode) => {
    // Don't update state during drag - let the graph handle it
    // The graph library manages the visual position during drag
  }, []);

  const handleNodeDragEnd = useCallback(async (node: GraphNode) => {
    // Only persist position after drag ends
    try {
      if (node.x !== undefined && node.y !== undefined) {
        await graphApi.updateNodePosition(node.id, node.x, node.y);
        console.log(`Node position saved: ${node.id}`, { x: node.x, y: node.y });
      }
    } catch (err) {
      console.error('Error updating node position:', err);
    }
  }, []);

  const handleNodeUpdate = useCallback(async (updatedNode: GraphNode) => {
    try {
      const updates: Partial<{ label: string; text: string; type: string }> = {};

      if (updatedNode.label !== selectedNode?.label) {
        updates.label = updatedNode.label;
      }
      if (updatedNode.text !== selectedNode?.text) {
        updates.text = updatedNode.text;
      }
      if (updatedNode.type !== selectedNode?.type) {
        updates.type = updatedNode.type;
      }

      if (Object.keys(updates).length > 0) {
        await graphApi.updateNode(updatedNode.id, updates);

        // Deep clone to prevent mutations
        setGraphData(prev => ({
          nodes: prev.nodes.map(n =>
            n.id === updatedNode.id ? { ...updatedNode } : { ...n }
          ),
          links: prev.links.map(l => ({ ...l })),
        }));

        setSelectedNode(updatedNode);
      }
    } catch (err) {
      console.error('Error updating node:', err);
    }
  }, [selectedNode]);

  const handleDeleteLink = useCallback(async (link: GraphLink) => {
    try {
      const sourceId = typeof link.source === 'string' ? link.source : link.source.id;
      const targetId = typeof link.target === 'string' ? link.target : link.target.id;

      await graphApi.deleteLink(sourceId, targetId);

      // Deep clone to prevent mutations
      setGraphData(prev => ({
        nodes: prev.nodes.map(n => ({ ...n })),
        links: prev.links.filter(l => {
          const lSourceId = typeof l.source === 'string' ? l.source : l.source.id;
          const lTargetId = typeof l.target === 'string' ? l.target : l.target.id;
          return !(lSourceId === sourceId && lTargetId === targetId);
        }).map(l => ({ ...l })),
      }));
    } catch (err) {
      console.error('Error deleting link:', err);
    }
  }, []);

  const handleBackgroundClick = useCallback(() => {
    setSelectedNode(null);
    firstSelectedNodeRef.current = null;
  }, []);

  const handleCloseSidebar = useCallback(() => {
    setSelectedNode(null);
  }, []);

  if (isLoading) {
    return (
      <div className="app-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading graph...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-container">
        <div className="error-state">
          <h2>Error Loading Graph</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Knowledge Graph Viewer</h1>
        <div className="header-info">
          <span className="node-count">{graphData.nodes.length} nodes</span>
          <span className="link-count">{graphData.links.length} links</span>
          {shiftPressed && (
            <span className="shift-indicator">
              🔗 Shift mode: Click two nodes to create link
            </span>
          )}
        </div>
      </header>

      <div className="graph-container">
        <GraphView
          data={immutableGraphData}
          selectedNode={selectedNode}
          onNodeClick={handleNodeClick}
          onNodeDrag={handleNodeDrag}
          onNodeDragEnd={handleNodeDragEnd}
          onBackgroundClick={handleBackgroundClick}
        />
      </div>

      {selectedNode && (
        <Sidebar
          selectedNode={selectedNode}
          links={graphData.links}
          onNodeUpdate={handleNodeUpdate}
          onDeleteLink={handleDeleteLink}
          onClose={handleCloseSidebar}
        />
      )}
    </div>
  );
}

export default App;
