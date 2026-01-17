import type { Blog } from '../types/blog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Skeleton } from './ui/skeleton';
import { cn } from '../lib/utils';
import { Clock, Trash2 } from 'lucide-react';

// Category color mapping for visual distinction
const categoryColors: Record<string, string> = {
    FINANCE: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400',
    TECH: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400',
    CAREER: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400',
    EDUCATION: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
    REGULATIONS: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-400',
    LIFESTYLE: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-400',
};

interface BlogCardProps {
    blog: Blog;
    isSelected: boolean;
    onClick: () => void;
    onDelete?: (id: string) => void;
}

function BlogCard({ blog, isSelected, onClick, onDelete }: BlogCardProps) {
    const formattedDate = new Date(blog.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });

    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent card selection
        if (onDelete) {
            onDelete(blog.id);
        }
    };

    return (
        <Card
            className={cn(
                "cursor-pointer card-sidebar group relative rounded-xl",
                isSelected && "glass-card ring-2 ring-primary/30 shadow-lg"
            )}
            onClick={onClick}
        >
            {/* Delete Button - appears on hover */}
            {onDelete && (
                <button
                    onClick={handleDelete}
                    className="absolute top-3 right-3 p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 bg-transparent hover:bg-red-500/10 hover:shadow-lg hover:shadow-red-500/25 border border-transparent hover:border-red-500/40 z-10"
                    aria-label="Delete blog"
                >
                    <Trash2 className="w-4 h-4 text-muted-foreground hover:text-red-500 transition-colors" />
                </button>
            )}

            <CardHeader className="pb-3 pr-12">
                <div className="flex flex-wrap gap-2 mb-3">
                    {blog.category.map((cat) => (
                        <Badge
                            key={cat}
                            className={cn(
                                "text-xs font-medium border-0 rounded-full px-3 py-0.5 tag-premium",
                                categoryColors[cat] || 'bg-secondary text-secondary-foreground'
                            )}
                        >
                            {cat}
                        </Badge>
                    ))}
                </div>
                <CardTitle className="text-base font-semibold leading-snug line-clamp-2 group-hover:text-primary transition-colors tracking-tight">
                    {blog.title}
                </CardTitle>
                <CardDescription className="text-xs text-calm flex items-center gap-1.5 mt-2">
                    <Clock className="w-3 h-3" />
                    {formattedDate}
                </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
                <p className="text-sm text-calm line-clamp-2 leading-relaxed">
                    {blog.description}
                </p>
            </CardContent>
        </Card>
    );
}

export function BlogCardSkeleton() {
    return (
        <Card>
            <CardHeader className="pb-3">
                <div className="flex gap-2 mb-2">
                    <Skeleton className="h-5 w-16" />
                    <Skeleton className="h-5 w-12" />
                </div>
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-24 mt-1" />
            </CardHeader>
            <CardContent className="pt-0">
                <Skeleton className="h-4 w-full mb-1" />
                <Skeleton className="h-4 w-2/3" />
            </CardContent>
        </Card>
    );
}

interface BlogListProps {
    blogs: Blog[] | undefined;
    isLoading: boolean;
    isError: boolean;
    error: Error | null;
    selectedBlogId: string | null;
    onSelectBlog: (id: string) => void;
    onDeleteBlog?: (id: string) => void;
}

export function BlogList({
    blogs,
    isLoading,
    isError,
    error,
    selectedBlogId,
    onSelectBlog,
    onDeleteBlog,
}: BlogListProps) {
    if (isError) {
        return (
            <div className="flex items-center justify-center h-full p-6">
                <div className="text-center">
                    <div className="text-destructive text-lg font-semibold mb-2">
                        Error loading blogs
                    </div>
                    <p className="text-muted-foreground text-sm">
                        {error?.message || 'Something went wrong. Please try again.'}
                    </p>
                </div>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="space-y-4 p-4">
                {[...Array(5)].map((_, i) => (
                    <BlogCardSkeleton key={i} />
                ))}
            </div>
        );
    }

    if (!blogs || blogs.length === 0) {
        return (
            <div className="flex items-center justify-center h-full p-6">
                <p className="text-muted-foreground">No blogs available.</p>
            </div>
        );
    }

    return (
        <div className="space-y-4 p-4 pb-8 overflow-y-auto h-full">
            {blogs.map((blog) => (
                <BlogCard
                    key={blog.id}
                    blog={blog}
                    isSelected={selectedBlogId === blog.id}
                    onClick={() => onSelectBlog(blog.id)}
                    onDelete={onDeleteBlog}
                />
            ))}
        </div>
    );
}

