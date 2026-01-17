import type { Blog } from '../types/blog';
import { Badge } from './ui/badge';
import { Skeleton } from './ui/skeleton';
import { Calendar, ArrowLeft, Clock, BookOpen, Share2, User } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '../lib/utils';

// Category color mapping for visual distinction
const categoryColors: Record<string, string> = {
    FINANCE: 'bg-emerald-500 hover:bg-emerald-600 text-white',
    TECH: 'bg-blue-500 hover:bg-blue-600 text-white',
    CAREER: 'bg-purple-500 hover:bg-purple-600 text-white',
    EDUCATION: 'bg-amber-500 hover:bg-amber-600 text-white',
    REGULATIONS: 'bg-rose-500 hover:bg-rose-600 text-white',
    LIFESTYLE: 'bg-cyan-500 hover:bg-cyan-600 text-white',
};

// Calculate reading time based on word count
function calculateReadingTime(content: string): number {
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
}

interface BlogDetailProps {
    blog: Blog | undefined;
    isLoading: boolean;
    isError: boolean;
    error: Error | null;
    onBack?: () => void;
    showBackButton?: boolean;
}

export function BlogDetailSkeleton() {
    return (
        <div className="p-6 space-y-6 animate-pulse">
            <Skeleton className="w-full h-64 rounded-xl" />
            <div className="space-y-4">
                <div className="flex gap-2">
                    <Skeleton className="h-7 w-24 rounded-full" />
                    <Skeleton className="h-7 w-20 rounded-full" />
                </div>
                <Skeleton className="h-12 w-4/5" />
                <div className="flex gap-4">
                    <Skeleton className="h-5 w-32" />
                    <Skeleton className="h-5 w-24" />
                </div>
            </div>
            <div className="space-y-4 pt-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
            </div>
        </div>
    );
}

export function BlogDetail({
    blog,
    isLoading,
    isError,
    error,
    onBack,
    showBackButton = false,
}: BlogDetailProps) {
    if (isError) {
        return (
            <div className="flex flex-col items-center justify-center h-full p-6">
                {showBackButton && onBack && (
                    <Button variant="ghost" onClick={onBack} className="mb-4">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to list
                    </Button>
                )}
                <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
                        <span className="text-3xl">⚠️</span>
                    </div>
                    <div className="text-destructive text-lg font-semibold mb-2">
                        Error loading blog
                    </div>
                    <p className="text-muted-foreground text-sm">
                        {error?.message || 'Unable to load the blog post.'}
                    </p>
                </div>
            </div>
        );
    }

    if (isLoading) {
        return <BlogDetailSkeleton />;
    }

    if (!blog) {
        return (
            <div className="flex items-center justify-center h-full p-6">
                <div className="text-center fade-in">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center mx-auto mb-6">
                        <BookOpen className="w-10 h-10 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-3">
                        Select a blog to read
                    </h3>
                    <p className="text-muted-foreground max-w-sm">
                        Choose an article from the list to view its content here.
                    </p>
                </div>
            </div>
        );
    }

    const formattedDate = new Date(blog.date).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    const readingTime = calculateReadingTime(blog.content);

    return (
        <div className="overflow-y-auto h-full fade-in">
            {showBackButton && onBack && (
                <div className="p-4 border-b lg:hidden glass">
                    <Button variant="ghost" onClick={onBack} size="sm">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to list
                    </Button>
                </div>
            )}

            {/* Cover Image */}
            <div className="relative w-full h-72 md:h-96 overflow-hidden">
                <img
                    src={blog.coverImage}
                    alt={blog.title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg';
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
            </div>

            {/* Content */}
            <div className="p-6 md:p-8 -mt-32 relative">
                <div className="glass-card-main rounded-2xl p-6 md:p-8">
                    {/* Categories */}
                    <div className="flex flex-wrap gap-2 mb-6">
                        {blog.category.map((cat) => (
                            <Badge
                                key={cat}
                                className={cn(
                                    "text-xs font-semibold px-4 py-1.5 rounded-full tag-premium",
                                    categoryColors[cat] || 'bg-primary text-primary-foreground'
                                )}
                            >
                                {cat}
                            </Badge>
                        ))}
                    </div>

                    {/* Title */}
                    <h1 className="text-3xl md:text-5xl title-premium text-foreground mb-6">
                        {blog.title}
                    </h1>

                    {/* Share Button */}
                    <Button
                        size="sm"
                        className="mb-8 gap-2 btn-premium border-0 rounded-full px-5"
                        onClick={() => {
                            navigator.clipboard.writeText(window.location.href);
                            alert('Link copied to clipboard!');
                        }}
                    >
                        <Share2 className="w-4 h-4" />
                        Share Article
                    </Button>

                    {/* Meta Info */}
                    <div className="flex flex-wrap items-center gap-6 text-calm text-sm mb-8 pb-8">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-primary/70" />
                            <span>{formattedDate}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-primary/70" />
                            <span>{readingTime} min read</span>
                        </div>
                    </div>

                    {/* Accent Divider */}
                    <div className="accent-divider mb-8" />

                    {/* Description */}
                    <div className="relative mb-10 fade-in-up stagger-1" style={{ opacity: 0 }}>
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-purple-500 to-accent rounded-full" />
                        <p className="text-lg md:text-xl text-calm pl-6 italic leading-relaxed">
                            {blog.description}
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="prose prose-slate dark:prose-invert max-w-none">
                        {blog.content.split('\n\n').map((paragraph, index) => (
                            <p key={index} className="text-foreground mb-6 leading-relaxed text-base md:text-lg fade-in-up" style={{ animationDelay: `${0.2 + index * 0.05}s`, opacity: 0 }}>
                                {paragraph}
                            </p>
                        ))}
                    </div>

                    {/* Author Section */}
                    <div className="mt-10 pt-8 border-t border-border">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center">
                                <User className="w-7 h-7 text-white" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Written by</p>
                                <p className="text-lg font-semibold text-foreground">{blog.author || 'Anonymous'}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

