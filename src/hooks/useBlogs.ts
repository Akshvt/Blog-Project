import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { blogsApi } from '../api/blogs';
import type { Blog, CreateBlogInput } from '../types/blog';

// Hook to fetch all blogs
export function useBlogs() {
    return useQuery<Blog[], Error>({
        queryKey: ['blogs'],
        queryFn: blogsApi.getBlogs,
    });
}

// Hook to fetch a single blog by ID
export function useBlog(id: string | null) {
    return useQuery<Blog, Error>({
        queryKey: ['blog', id],
        queryFn: () => blogsApi.getBlogById(id!),
        enabled: !!id,
    });
}

// Hook to create a new blog
export function useCreateBlog() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (blogData: CreateBlogInput) => blogsApi.createBlog(blogData),
        onSuccess: () => {
            // Invalidate and refetch blogs list after creation
            queryClient.invalidateQueries({ queryKey: ['blogs'] });
        },
    });
}

// Hook to delete a blog
export function useDeleteBlog() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => blogsApi.deleteBlog(id),
        onSuccess: () => {
            // Invalidate and refetch blogs list after deletion
            queryClient.invalidateQueries({ queryKey: ['blogs'] });
        },
    });
}

