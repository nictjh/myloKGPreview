# Knowledge Graph Viewer

A clean and professional React application for visualizing and interacting with knowledge graphs. Built with Vite, React, TypeScript, and react-force-graph-2d.

![Knowledge Graph Viewer](https://img.shields.io/badge/React-19-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue) ![Vite](https://img.shields.io/badge/Vite-7-purple)

## Features

### 🎨 Visualization
- **Force-directed graph layout** using react-force-graph-2d
- **Node type differentiation** with color coding:
  - 🔵 Documents (blue)
  - 🟢 Memories (green)
  - ⚪ Other types (gray)
- **Interactive zoom and pan** for easy navigation
- **Smooth animations** and transitions

### ✏️ Editing & Interaction
- **Drag nodes** to reposition (positions persist to backend)
- **Click nodes** to select and edit properties in sidebar
- **Shift + Click** two nodes to create semantic links
- **Edit node properties**: label, text, and type
- **Delete links** via sidebar interface
- **Visual selection indicator** for active nodes

### 🎯 User Experience
- Clean, professional UI design
- Real-time graph updates
- Loading and error states
- Responsive layout
- Keyboard shortcuts (Shift for link creation)

## Getting Started

### Prerequisites
- Node.js 20.19+ or 22.12+
- npm 10+
- Backend API running at `http://localhost:3000` (or configured URL)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd mylo-graph-view
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` to set your backend API configuration:
```env
VITE_API_URL=http://localhost:8081
VITE_DOCUMENT_ID=a07c21aa-ac50-4573-a41b-6a06737ceab8
VITE_THRESHOLD=0.8
```

### Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Backend API Requirements

### Current Implementation

The application currently uses a single endpoint:

#### `GET /api/graph/:documentId?threshold=:threshold`
Returns the complete graph data for a specific document.

**Example:**
```bash
curl "http://localhost:8081/api/graph/a07c21aa-ac50-4573-a41b-6a06737ceab8?threshold=0.8"
```

**Response:**
```json
{
  "nodes": [
    {
      "id": "uuid",
      "type": "document|memory",
      "label": "Node label",
      "text": "Optional text content"
    }
  ],
  "links": [
    {
      "source": "source-node-id",
      "target": "target-node-id",
      "type": "contains|semantic",
      "weight": 1
    }
  ]
}
```

### Future Endpoints (Placeholders Active)

The following endpoints are planned for future implementation. The frontend already supports these features with optimistic updates and placeholder API calls that log to console.

#### `PATCH /api/graph/nodes/:nodeId/position`
Update node position after drag.

**Request body:**
```json
{
  "x": 100,
  "y": 200
}
```

#### `PATCH /api/graph/nodes/:nodeId`
Update node properties.

**Request body:**
```json
{
  "label": "Updated label",
  "text": "Updated text",
  "type": "memory"
}
```

#### `POST /api/graph/links`
Create a new link between nodes.

**Request body:**
```json
{
  "source": "source-node-id",
  "target": "target-node-id",
  "type": "semantic"
}
```

#### `DELETE /api/graph/links`
Delete a link between nodes.

**Request body:**
```json
{
  "source": "source-node-id",
  "target": "target-node-id"
}
```

### Implementing Backend Endpoints

When you're ready to implement the mutation endpoints (update, create, delete), simply uncomment the code in `src/services/graphApi.ts`. Each placeholder function contains the ready-to-use fetch code.

**Example from `graphApi.ts`:**
```typescript
// Remove the console.log and setTimeout
// Uncomment the fetch block
const response = await fetch(`${API_BASE_URL}/api/graph/nodes/${nodeId}/position`, {
  method: 'PATCH',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ x, y }),
});
```

## Usage Guide

### Viewing the Graph
- The graph loads automatically when the application starts
- Use mouse wheel to zoom in/out
- Click and drag the background to pan around

### Selecting & Editing Nodes
1. Click any node to select it
2. The sidebar opens showing node properties
3. Edit the label, text, or type
4. Changes save automatically to the backend
5. Click the ✕ or click background to close sidebar

### Moving Nodes
1. Click and drag any node to reposition it
2. Release to fix the position
3. Position is automatically saved to backend

### Creating Semantic Links
1. Hold down the **Shift** key
2. Click the first node (you'll see a confirmation in console)
3. Click the second node
4. A semantic link is created between them
5. Release Shift when done

### Deleting Links
1. Select a node connected to the link
2. In the sidebar, scroll to "Connected Links"
3. Click the "Delete" button next to the link
4. The link is removed from the graph

## Project Structure

```
src/
├── components/
│   ├── GraphView.tsx      # Main graph visualization component
│   ├── Sidebar.tsx        # Node editing sidebar
│   └── Sidebar.css        # Sidebar styles
├── services/
│   └── graphApi.ts        # API client for backend communication
├── types.ts               # TypeScript type definitions
├── App.tsx                # Main application component
├── App.css                # Application styles
├── main.tsx               # Application entry point
└── index.css              # Global styles
```

## Technology Stack

- **React 19** - UI framework
- **TypeScript 5.9** - Type safety
- **Vite 7** - Build tool and dev server
- **react-force-graph-2d** - Force-directed graph visualization
- **ESLint** - Code linting

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions, please create an issue in the GitHub repository.
