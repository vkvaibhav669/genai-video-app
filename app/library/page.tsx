"use client";

import { useAppStore } from '@/lib/store';
import { VideoCard } from '@/components/video-card';
import { motion } from 'framer-motion';

export default function LibraryPage() {
    const { videos, removeVideo } = useAppStore();

    return (
        <div className="container mx-auto p-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight mb-2">Your Library</h1>
                <p className="text-muted-foreground">
                    Manage and edit your generated videos.
                </p>
            </div>

            {videos.length === 0 ? (
                <div className="text-center py-20 border border-dashed rounded-2xl border-white/10">
                    <p className="text-muted-foreground">No videos yet. Go to Studio to create one!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {videos.map((video, index) => (
                        <motion.div
                            key={video.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <VideoCard video={video} onDelete={removeVideo} />
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}
