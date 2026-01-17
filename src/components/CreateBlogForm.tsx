import { useState } from 'react';
import { useCreateBlog } from '../hooks/useBlogs';
import type { CreateBlogInput } from '../types/blog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { X, Plus, Loader2 } from 'lucide-react';
import { Badge } from './ui/badge';

interface CreateBlogFormProps {
    onClose: () => void;
    onSuccess?: () => void;
}

const CATEGORY_OPTIONS = [
    'FINANCE',
    'TECH',
    'CAREER',
    'EDUCATION',
    'REGULATIONS',
    'LIFESTYLE',
];

export function CreateBlogForm({ onClose, onSuccess }: CreateBlogFormProps) {
    const [formData, setFormData] = useState<CreateBlogInput>({
        title: '',
        category: [],
        description: '',
        coverImage: '',
        content: '',
        author: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});

    const createBlog = useCreateBlog();

    const validateForm = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!formData.title.trim()) {
            newErrors.title = 'Title is required';
        }
        if (formData.category.length === 0) {
            newErrors.category = 'Select at least one category';
        }
        if (!formData.description.trim()) {
            newErrors.description = 'Description is required';
        }
        if (!formData.coverImage.trim()) {
            newErrors.coverImage = 'Cover image URL is required';
        }
        if (!formData.content.trim()) {
            newErrors.content = 'Content is required';
        }
        if (!formData.author.trim()) {
            newErrors.author = 'Author name is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        try {
            await createBlog.mutateAsync(formData);
            onSuccess?.();
            onClose();
        } catch (error) {
            console.error('Failed to create blog:', error);
        }
    };

    const toggleCategory = (cat: string) => {
        setFormData((prev) => ({
            ...prev,
            category: prev.category.includes(cat)
                ? prev.category.filter((c) => c !== cat)
                : [...prev.category, cat],
        }));
        if (errors.category) {
            setErrors((prev) => ({ ...prev, category: '' }));
        }
    };

    const handleInputChange = (
        field: keyof CreateBlogInput,
        value: string
    ) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: '' }));
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
                <CardHeader className="flex flex-row items-center justify-between border-b">
                    <CardTitle className="text-xl">Create New Blog</CardTitle>
                    <Button variant="ghost" size="icon" onClick={onClose}>
                        <X className="w-5 h-5" />
                    </Button>
                </CardHeader>
                <CardContent className="overflow-y-auto p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Title */}
                        <div className="space-y-2">
                            <Label htmlFor="title">Title *</Label>
                            <Input
                                id="title"
                                placeholder="Enter blog title"
                                value={formData.title}
                                onChange={(e) => handleInputChange('title', e.target.value)}
                            />
                            {errors.title && (
                                <p className="text-destructive text-sm">{errors.title}</p>
                            )}
                        </div>

                        {/* Author */}
                        <div className="space-y-2">
                            <Label htmlFor="author">Author Name *</Label>
                            <Input
                                id="author"
                                placeholder="Enter your name"
                                value={formData.author}
                                onChange={(e) => handleInputChange('author', e.target.value)}
                            />
                            {errors.author && (
                                <p className="text-destructive text-sm">{errors.author}</p>
                            )}
                        </div>

                        {/* Categories */}
                        <div className="space-y-2">
                            <Label>Categories *</Label>
                            <div className="flex flex-wrap gap-2">
                                {CATEGORY_OPTIONS.map((cat) => (
                                    <Badge
                                        key={cat}
                                        variant={formData.category.includes(cat) ? 'default' : 'outline'}
                                        className="cursor-pointer transition-colors"
                                        onClick={() => toggleCategory(cat)}
                                    >
                                        {cat}
                                    </Badge>
                                ))}
                            </div>
                            {errors.category && (
                                <p className="text-destructive text-sm">{errors.category}</p>
                            )}
                        </div>

                        {/* Description */}
                        <div className="space-y-2">
                            <Label htmlFor="description">Description *</Label>
                            <Textarea
                                id="description"
                                placeholder="Short summary of the blog"
                                value={formData.description}
                                onChange={(e) => handleInputChange('description', e.target.value)}
                                rows={2}
                            />
                            {errors.description && (
                                <p className="text-destructive text-sm">{errors.description}</p>
                            )}
                        </div>

                        {/* Cover Image */}
                        <div className="space-y-2">
                            <Label htmlFor="coverImage">Cover Image URL *</Label>
                            <Input
                                id="coverImage"
                                placeholder="https://example.com/image.jpg"
                                value={formData.coverImage}
                                onChange={(e) => handleInputChange('coverImage', e.target.value)}
                            />
                            {errors.coverImage && (
                                <p className="text-destructive text-sm">{errors.coverImage}</p>
                            )}
                            {formData.coverImage && (
                                <div className="mt-2 rounded-md overflow-hidden h-32">
                                    <img
                                        src={formData.coverImage}
                                        alt="Preview"
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).style.display = 'none';
                                        }}
                                    />
                                </div>
                            )}
                        </div>

                        {/* Content */}
                        <div className="space-y-2">
                            <Label htmlFor="content">Content *</Label>
                            <Textarea
                                id="content"
                                placeholder="Write your blog content here..."
                                value={formData.content}
                                onChange={(e) => handleInputChange('content', e.target.value)}
                                rows={8}
                            />
                            {errors.content && (
                                <p className="text-destructive text-sm">{errors.content}</p>
                            )}
                        </div>

                        {/* Error from API */}
                        {createBlog.isError && (
                            <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-md">
                                <p className="text-destructive text-sm">
                                    Failed to create blog. Please try again.
                                </p>
                            </div>
                        )}

                        {/* Actions */}
                        <div className="flex gap-3 pt-4">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={onClose}
                                className="flex-1"
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                className="flex-1"
                                disabled={createBlog.isPending}
                            >
                                {createBlog.isPending ? (
                                    <>
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                        Creating...
                                    </>
                                ) : (
                                    <>
                                        <Plus className="w-4 h-4 mr-2" />
                                        Create Blog
                                    </>
                                )}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
