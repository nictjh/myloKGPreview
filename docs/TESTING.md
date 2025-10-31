# Testing Guide

## Prerequisites

1. Your backend is running on `http://localhost:8081`
2. The endpoint `/api/graph/:documentId?threshold=:threshold` is working
3. You have graph data to visualize

## Quick Test

### 1. Verify Backend
```bash
curl "http://localhost:8081/api/graph/a07c21aa-ac50-4573-a41b-6a06737ceab8?threshold=0.8"
```

You should see JSON with `nodes` and `links`.

### 2. Start Frontend
```bash
npm run dev
```

### 3. Open in Browser
Go to: http://localhost:5173

## Feature Tests

### ✅ Test 1: Graph Loads
**Expected:** Graph appears with nodes and links from your backend

**What to check:**
- Nodes appear as colored circles (blue for documents, green for memories)
- Links connect the nodes
- Node labels are visible
- Header shows node/link count

**If it fails:**
- Check browser console for errors
- Verify backend URL in `.env`
- Check network tab for API call

---

### ✅ Test 2: Drag Node
**Steps:**
1. Click and drag any node
2. Release the mouse

**Expected:**
- Node moves smoothly
- Position stays fixed after release
- Console shows: `[Placeholder] Update node position: {nodeId} {x: ..., y: ...}`

**What it means:**
- ✅ UI works perfectly
- 🔜 Position stored in frontend (not backend yet)

---

### ✅ Test 3: Select & Edit Node
**Steps:**
1. Click any node
2. Sidebar opens on the right
3. Change the label
4. Change the type (dropdown)
5. Change the text (if available)

**Expected:**
- Sidebar opens smoothly
- Changes appear immediately in the graph
- Console shows: `[Placeholder] Update node: {nodeId} {label: "...", type: "..."}`

**What it means:**
- ✅ UI works perfectly
- 🔜 Changes stored in frontend (not backend yet)

---

### ✅ Test 4: Create Semantic Link
**Steps:**
1. Hold down **Shift** key
2. Header shows: "🔗 Shift mode: Click two nodes to create link"
3. Click first node
4. Click second node (different from first)
5. Release Shift

**Expected:**
- Link appears immediately between the nodes
- Console shows: `[Placeholder] Create link: {sourceId} -> {targetId} {type: "semantic"}`
- New link visible in graph

**What it means:**
- ✅ UI works perfectly
- 🔜 Link stored in frontend (not backend yet)

---

### ✅ Test 5: Delete Link
**Steps:**
1. Click a node that has connections
2. Sidebar opens
3. Scroll to "Connected Links" section
4. Click "Delete" on any link

**Expected:**
- Link disappears from graph immediately
- Console shows: `[Placeholder] Delete link: {sourceId} -> {targetId}`
- Link count in header decreases

**What it means:**
- ✅ UI works perfectly
- 🔜 Deletion in frontend only (not backend yet)

---

### ✅ Test 6: Navigation
**Steps:**
1. Scroll mouse wheel (zoom in/out)
2. Click and drag background (pan)
3. Click background (deselect node, close sidebar)

**Expected:**
- Smooth zoom and pan
- Sidebar closes when clicking background
- Graph remains responsive

---

## Console Output Examples

When everything is working, you'll see:

```
[Placeholder] Update node position: abc-123-def-456 {x: 150.5, y: 220.3}
[Placeholder] Update node: abc-123-def-456 {label: "My New Label"}
[Placeholder] Create link: abc-123 -> def-456 {type: "semantic"}
[Placeholder] Delete link: abc-123 -> def-456
```

These confirm the frontend is working and ready for backend integration!

## Common Issues

### Issue: Graph doesn't load
**Solutions:**
- Check backend is running: `curl http://localhost:8081/api/graph/...`
- Check `.env` file has correct URL
- Check browser console for CORS errors
- Verify document ID exists in backend

### Issue: Can't see changes after reload
**This is expected!** 
- Backend endpoints not implemented yet
- All changes are in frontend state only
- When you refresh, it loads from backend again
- This is normal until you implement persistence endpoints

### Issue: Console shows errors
**Check for:**
- Network errors (backend not running)
- CORS errors (backend needs CORS headers)
- 404 errors (wrong endpoint URL)

## Success Criteria

✅ **You're ready to use the app when:**

1. Graph loads and displays correctly
2. All interactions work (drag, edit, create links, delete links)
3. Console shows placeholder messages
4. UI is responsive and smooth
5. No JavaScript errors in console

## Next Steps

Once testing is successful:

1. **Use it!** The app is fully functional for visualization and editing
2. **Later:** Implement backend endpoints (see `BACKEND_IMPLEMENTATION.md`)
3. **Enable persistence:** Uncomment code in `src/services/graphApi.ts`

Happy testing! 🚀
