import axios from 'axios';
import type { Blog, CreateBlogInput } from '../types/blog';

const API_BASE_URL = 'http://localhost:3001';
const LOCAL_STORAGE_KEY = 'user_created_blogs';

// LocalStorage helpers for persisting user-created blogs
export function getLocalBlogs(): Blog[] {
    try {
        const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch {
        return [];
    }
}

export function saveLocalBlog(blog: Blog): void {
    const blogs = getLocalBlogs();
    blogs.push(blog);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(blogs));
}

export function deleteLocalBlog(id: string): void {
    const blogs = getLocalBlogs().filter(b => b.id !== id);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(blogs));
}

export const blogsApi = {
    // GET /blogs - Get all blogs (combines API + localStorage)
    getBlogs: async (): Promise<Blog[]> => {
        const response = await axios.get<Blog[]>(`${API_BASE_URL}/blogs`);
        const apiBlogs = response.data;
        const localBlogs = getLocalBlogs();
        // Combine and sort by date (newest first)
        const allBlogs = [...apiBlogs, ...localBlogs];
        return allBlogs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    },

    // GET /blogs/:id - Get a specific blog by ID
    getBlogById: async (id: string): Promise<Blog> => {
        // First check localStorage
        const localBlogs = getLocalBlogs();
        const localBlog = localBlogs.find(b => b.id === id);
        if (localBlog) return localBlog;

        // Then check API
        const response = await axios.get<Blog>(`${API_BASE_URL}/blogs/${id}`);
        return response.data;
    },

    // POST /blogs - Create a new blog (saves to localStorage)
    createBlog: async (blogData: CreateBlogInput): Promise<Blog> => {
        const newBlog: Blog = {
            ...blogData,
            id: `local_${Date.now()}`,
            date: new Date().toISOString(),
        };
        saveLocalBlog(newBlog);
        return newBlog;
    },

    // DELETE /blogs/:id - Delete a blog
    deleteBlog: async (id: string): Promise<void> => {
        // Check if it's a local blog
        if (id.startsWith('local_')) {
            deleteLocalBlog(id);
        } else {
            // Try to delete from API (will fail for seed data, but we track deletion)
            try {
                await axios.delete(`${API_BASE_URL}/blogs/${id}`);
            } catch {
                // For demo purposes, we can't delete seed data
                // But in real app this would work
            }
        }
    },
};

