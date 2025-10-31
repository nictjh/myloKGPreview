import type { GraphNode, GraphLink } from '../types';
import './Sidebar.css';

interface SidebarProps {
  selectedNode: GraphNode | null;
  links: GraphLink[];
  onNodeUpdate: (node: GraphNode) => void;
  onDeleteLink: (link: GraphLink) => void;
  onClose: () => void;
}

export const Sidebar = ({
  selectedNode,
  links,
  onNodeUpdate,
  onDeleteLink,
  onClose
}: SidebarProps) => {
  if (!selectedNode) {
    return null;
  }

  const handleLabelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onNodeUpdate({ ...selectedNode, label: e.target.value });
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onNodeUpdate({ ...selectedNode, text: e.target.value });
  };

  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onNodeUpdate({ ...selectedNode, type: e.target.value });
  };

  // Get links connected to this node
  const connectedLinks = links.filter(
    link =>
      (typeof link.source === 'string' ? link.source : link.source.id) === selectedNode.id ||
      (typeof link.target === 'string' ? link.target : link.target.id) === selectedNode.id
  );

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Node Properties</h2>
        <button onClick={onClose} className="close-btn" aria-label="Close sidebar">
          ✕
        </button>
      </div>

      <div className="sidebar-content">
        <div className="form-group">
          <label htmlFor="node-id">ID</label>
          <input
            id="node-id"
            type="text"
            value={selectedNode.id}
            disabled
            className="input-disabled"
          />
        </div>

        <div className="form-group">
          <label htmlFor="node-type">Type</label>
          <select
            id="node-type"
            value={selectedNode.type}
            onChange={handleTypeChange}
            className="input-field"
          >
            <option value="document">Document</option>
            <option value="memory">Memory</option>
            <option value="concept">Concept</option>
            <option value="entity">Entity</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="node-label">Label</label>
          <input
            id="node-label"
            type="text"
            value={selectedNode.label}
            onChange={handleLabelChange}
            className="input-field"
            placeholder="Enter node label"
          />
        </div>

        {selectedNode.text !== undefined && (
          <div className="form-group">
            <label htmlFor="node-text">Text</label>
            <textarea
              id="node-text"
              value={selectedNode.text || ''}
              onChange={handleTextChange}
              className="input-field textarea"
              placeholder="Enter node text"
              rows={6}
            />
          </div>
        )}

        <div className="links-section">
          <h3>Connected Links ({connectedLinks.length})</h3>
          {connectedLinks.length === 0 ? (
            <p className="no-links">No connected links</p>
          ) : (
            <ul className="links-list">
              {connectedLinks.map((link, index) => {
                const sourceId = typeof link.source === 'string' ? link.source : link.source.id;
                const targetId = typeof link.target === 'string' ? link.target : link.target.id;
                const isSource = sourceId === selectedNode.id;
                const otherNodeId = isSource ? targetId : sourceId;

                return (
                  <li key={`${sourceId}-${targetId}-${index}`} className="link-item">
                    <div className="link-info">
                      <span className="link-direction">
                        {isSource ? '→' : '←'}
                      </span>
                      <span className="link-type">{link.type}</span>
                      <span className="link-other-node">{otherNodeId.substring(0, 8)}...</span>
                    </div>
                    <button
                      onClick={() => onDeleteLink(link)}
                      className="delete-link-btn"
                      aria-label="Delete link"
                    >
                      Delete
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
