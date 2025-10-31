import type { GraphData } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8081';
const DOCUMENT_ID = import.meta.env.VITE_DOCUMENT_ID || 'a07c21aa-ac50-4573-a41b-6a06737ceab8';
const THRESHOLD = import.meta.env.VITE_THRESHOLD || '0.8';

export const graphApi = {
  async fetchGraph(): Promise<GraphData> {
    const response = await fetch(
      `${API_BASE_URL}/api/graph/${DOCUMENT_ID}?threshold=${THRESHOLD}`
    );
    if (!response.ok) {
      throw new Error(`Failed to fetch graph: ${response.statusText}`);
    }
    return response.json();
  },

  async updateNodePosition(nodeId: string, x: number, y: number): Promise<void> {
    // TODO: Backend endpoint not implemented yet
    console.log(`[Placeholder] Update node position: ${nodeId}`, { x, y });

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 100));

    // Uncomment when backend is ready:
    // const response = await fetch(`${API_BASE_URL}/api/graph/nodes/${nodeId}/position`, {
    //   method: 'PATCH',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({ x, y }),
    // });
    // if (!response.ok) {
    //   throw new Error(`Failed to update node position: ${response.statusText}`);
    // }
  },

  async updateNode(nodeId: string, updates: Partial<{ label: string; text: string; type: string }>): Promise<void> {
    // TODO: Backend endpoint not implemented yet
    console.log(`[Placeholder] Update node: ${nodeId}`, updates);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 100));

    // Uncomment when backend is ready:
    // const response = await fetch(`${API_BASE_URL}/api/graph/nodes/${nodeId}`, {
    //   method: 'PATCH',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify(updates),
    // });
    // if (!response.ok) {
    //   throw new Error(`Failed to update node: ${response.statusText}`);
    // }
  },

  async createLink(sourceId: string, targetId: string, type: string = 'semantic'): Promise<void> {
    // TODO: Backend endpoint not implemented yet
    console.log(`[Placeholder] Create link: ${sourceId} -> ${targetId}`, { type });

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 100));

    // Uncomment when backend is ready:
    // const response = await fetch(`${API_BASE_URL}/api/graph/links`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({ source: sourceId, target: targetId, type }),
    // });
    // if (!response.ok) {
    //   throw new Error(`Failed to create link: ${response.statusText}`);
    // }
  },

  async deleteLink(sourceId: string, targetId: string): Promise<void> {
    // TODO: Backend endpoint not implemented yet
    console.log(`[Placeholder] Delete link: ${sourceId} -> ${targetId}`);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 100));

    // Uncomment when backend is ready:
    // const response = await fetch(`${API_BASE_URL}/api/graph/links`, {
    //   method: 'DELETE',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({ source: sourceId, target: targetId }),
    // });
    // if (!response.ok) {
    //   throw new Error(`Failed to delete link: ${response.statusText}`);
    // }
  },
};
