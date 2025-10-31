# Backend Implementation Guide

## Current Status

✅ **Working:** `GET /api/graph/:documentId?threshold=:threshold`
🔜 **Placeholders:** All mutation operations (update, create, delete)

## How It Works Now

The frontend is **fully functional** with all features working:

- ✅ Graph loads from your endpoint
- ✅ Nodes can be dragged (positions stored in frontend state)
- ✅ Nodes can be edited (changes stored in frontend state)
- ✅ Links can be created (stored in frontend state)
- ✅ Links can be deleted (removed from frontend state)

**All operations use "optimistic updates"** - changes appear immediately in the UI and are logged to the browser console.

## When You Implement Backend Endpoints

### Step 1: Create the Backend Endpoints

Implement these endpoints in your backend:

```
PATCH /api/graph/nodes/:nodeId/position
PATCH /api/graph/nodes/:nodeId
POST /api/graph/links
DELETE /api/graph/links
```

### Step 2: Enable in Frontend

Open `src/services/graphApi.ts` and for each function:

1. **Remove** the placeholder code:
   ```typescript
   // Remove these lines:
   console.log(`[Placeholder] ...`);
   await new Promise(resolve => setTimeout(resolve, 100));
   ```

2. **Uncomment** the real API code:
   ```typescript
   // Remove the // from these lines:
   const response = await fetch(...);
   if (!response.ok) { ... }
   ```

### Example: Enabling `updateNodePosition`

**Before (Placeholder):**
```typescript
async updateNodePosition(nodeId: string, x: number, y: number): Promise<void> {
  console.log(`[Placeholder] Update node position: ${nodeId}`, { x, y });
  await new Promise(resolve => setTimeout(resolve, 100));
  
  // const response = await fetch(...);
  // if (!response.ok) { ... }
}
```

**After (Backend Enabled):**
```typescript
async updateNodePosition(nodeId: string, x: number, y: number): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/api/graph/nodes/${nodeId}/position`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ x, y }),
  });
  if (!response.ok) {
    throw new Error(`Failed to update node position: ${response.statusText}`);
  }
}
```

## Endpoint Details

### 1. Update Node Position
```
PATCH /api/graph/nodes/:nodeId/position
Content-Type: application/json

{
  "x": 123.45,
  "y": 678.90
}
```

**When triggered:** User drags a node and releases it

---

### 2. Update Node Properties
```
PATCH /api/graph/nodes/:nodeId
Content-Type: application/json

{
  "label": "Updated label",
  "text": "Updated text content",
  "type": "memory"
}
```

**When triggered:** User edits node in sidebar (label, text, or type)

---

### 3. Create Link
```
POST /api/graph/links
Content-Type: application/json

{
  "source": "source-node-uuid",
  "target": "target-node-uuid",
  "type": "semantic"
}
```

**When triggered:** User holds Shift and clicks two nodes

---

### 4. Delete Link
```
DELETE /api/graph/links
Content-Type: application/json

{
  "source": "source-node-uuid",
  "target": "target-node-uuid"
}
```

**When triggered:** User clicks "Delete" button in sidebar's connected links section

## Testing the Placeholders

1. Start your backend on port 8081
2. Start the frontend: `npm run dev`
3. Open browser console (F12)
4. Perform actions (drag node, edit properties, create/delete links)
5. Watch console logs showing placeholder operations

**Example console output:**
```
[Placeholder] Update node position: abc-123 {x: 100, y: 200}
[Placeholder] Create link: abc-123 -> def-456 {type: "semantic"}
[Placeholder] Delete link: abc-123 -> def-456
```

## Frontend State Management

The frontend uses React state to manage the graph:

```typescript
const [graphData, setGraphData] = useState<GraphData>({ nodes: [], links: [] });
```

All operations update this state optimistically, so the UI responds instantly. When you enable backend endpoints, the operations will persist to your database.

## Gradual Implementation

You can implement endpoints one at a time:

1. ✅ Start with node position (easiest)
2. ✅ Then node properties
3. ✅ Then create links
4. ✅ Finally delete links

The frontend will work with whatever mix of placeholder/real endpoints you have.

## Questions?

Check the code in `src/services/graphApi.ts` - each function has the complete implementation commented out and ready to enable.
