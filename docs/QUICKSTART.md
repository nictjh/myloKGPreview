# Quick Start Guide

## 1. Setup Environment Variables

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Edit the `.env` file to configure your backend:
```
VITE_API_URL=http://localhost:8081
VITE_DOCUMENT_ID=a07c21aa-ac50-4573-a41b-6a06737ceab8
VITE_THRESHOLD=0.8
```

**Configuration Options:**
- `VITE_API_URL` - Your backend API base URL
- `VITE_DOCUMENT_ID` - The document ID to query
- `VITE_THRESHOLD` - Similarity threshold (0.0 - 1.0)

## 2. Start Development Server

```bash
npm run dev
```

The application will be available at: http://localhost:5173

## 3. Interact with the Graph

### Basic Navigation
- **Zoom**: Mouse wheel
- **Pan**: Click and drag background
- **Select node**: Click on any node

### Editing Nodes
1. Click a node to open the sidebar
2. Edit label, text, or type
3. Changes save automatically
4. Click ✕ or background to close

### Moving Nodes
- Click and drag any node to reposition
- Release to save position to backend

### Creating Links
1. Hold **Shift** key
2. Click first node
3. Click second node
4. Link is created automatically

### Deleting Links
1. Select a node
2. View connected links in sidebar
3. Click "Delete" button next to link

## Backend API Setup

Your backend currently exposes:

- `GET /api/graph/:documentId?threshold=:threshold` - Return graph data

**Coming Soon (Placeholders Active):**
- `PATCH /api/graph/nodes/:id/position` - Update node position
- `PATCH /api/graph/nodes/:id` - Update node properties
- `POST /api/graph/links` - Create new link
- `DELETE /api/graph/links` - Delete link

**Note:** The frontend will work normally for all features. Updates are applied optimistically in the UI, and placeholder API calls log to console. When you implement the backend endpoints, simply uncomment the code in `src/services/graphApi.ts`.

## Troubleshooting

### Graph not loading
- Check backend is running on port 8081
- Verify `VITE_API_URL` in `.env`
- Check browser console for errors
- Ensure document ID exists in your backend

### Changes not persisting
- **This is expected!** Backend endpoints are placeholders
- Check console logs to see operations being performed
- All changes work in the UI (optimistic updates)
- Implement backend endpoints when ready

## Build for Production

```bash
npm run build
npm run preview  # Preview production build
```

Build output will be in the `dist/` directory.
