const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://honey-herbal-backend.onrender.com/api';

// Helper to get base URL without /api suffix
const getBaseUrl = () => API_BASE_URL.replace(/\/api$/, '');

// Gallery API
export const galleryApi = {
    getAll: async () => {
        const res = await fetch(`${API_BASE_URL}/gallery`);
        const data = await res.json();
        return data.data;
    },

    add: async (item: { imageUrl: string; caption: string; category: string }) => {
        const res = await fetch(`${API_BASE_URL}/gallery`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(item)
        });
        const data = await res.json();
        return data.data;
    },

    update: async (id: string, item: { imageUrl?: string; caption?: string; category?: string }) => {
        const res = await fetch(`${API_BASE_URL}/gallery/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(item)
        });
        const data = await res.json();
        return data.data;
    },

    delete: async (id: string) => {
        await fetch(`${API_BASE_URL}/gallery/${id}`, { method: 'DELETE' });
    },

    uploadImage: async (file: File): Promise<string> => {
        const formData = new FormData();
        formData.append('image', file);
        const res = await fetch(`${API_BASE_URL}/gallery/upload`, {
            method: 'POST',
            body: formData
        });
        const data = await res.json();
        // Return full URL for display
        return `${getBaseUrl()}${data.imageUrl}`;
    }
};

// Enquiry API
export const enquiryApi = {
    getAll: async () => {
        const res = await fetch(`${API_BASE_URL}/enquiries`);
        const data = await res.json();
        return data.data;
    },

    update: async (id: string, updates: { status?: string; notes?: string }) => {
        const res = await fetch(`${API_BASE_URL}/enquiries/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updates)
        });
        const data = await res.json();
        return data.data;
    },

    add: async (enquiry: { name: string; phone: string; email?: string; service: string; message: string }) => {
        const res = await fetch(`${API_BASE_URL}/enquiries`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(enquiry)
        });
        const data = await res.json();
        return data.data;
    },

    delete: async (id: string, password: string) => {
        const res = await fetch(`${API_BASE_URL}/enquiries/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ password })
        });
        const data = await res.json();
        if (!data.success) {
            throw new Error(data.error);
        }
        return data;
    }
};

// Settings API
export const settingsApi = {
    get: async () => {
        const res = await fetch(`${API_BASE_URL}/settings`);
        const data = await res.json();
        return data.data;
    },

    update: async (settings: Record<string, unknown>) => {
        const res = await fetch(`${API_BASE_URL}/settings`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(settings)
        });
        const data = await res.json();
        return data.data;
    }
};

// Services API
export const servicesApi = {
    getAll: async () => {
        const res = await fetch(`${API_BASE_URL}/services`);
        const data = await res.json();
        return data.data;
    },

    add: async (service: { title: string; description: string; price: string; category: string; icon?: string }) => {
        const res = await fetch(`${API_BASE_URL}/services`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(service)
        });
        const data = await res.json();
        return data.data;
    },

    update: async (id: string, service: { title?: string; description?: string; price?: string; category?: string; icon?: string }) => {
        const res = await fetch(`${API_BASE_URL}/services/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(service)
        });
        const data = await res.json();
        return data.data;
    },

    delete: async (id: string) => {
        await fetch(`${API_BASE_URL}/services/${id}`, { method: 'DELETE' });
    }
};

// Packages API
export const packagesApi = {
    getAll: async () => {
        const res = await fetch(`${API_BASE_URL}/packages`);
        const data = await res.json();
        return data.data;
    },

    add: async (pkg: { title: string; description: string; discount?: string; validUntil?: string }) => {
        const res = await fetch(`${API_BASE_URL}/packages`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(pkg)
        });
        const data = await res.json();
        return data.data;
    },

    update: async (id: string, pkg: { title?: string; description?: string; discount?: string; validUntil?: string }) => {
        const res = await fetch(`${API_BASE_URL}/packages/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(pkg)
        });
        const data = await res.json();
        return data.data;
    },

    delete: async (id: string) => {
        await fetch(`${API_BASE_URL}/packages/${id}`, { method: 'DELETE' });
    }
};

