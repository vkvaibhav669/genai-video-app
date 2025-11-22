"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAppStore } from '@/lib/store';
import { generateVideo } from '@/lib/api';
import { Loader2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function StudioPage() {
    const [prompt, setPrompt] = useState('');
    const [loading, setLoading] = useState(false);
    const [selectedModel, setSelectedModel] = useState('stable-video-diffusion');
    const addVideo = useAppStore((state) => state.addVideo);

    const models = [
        {
            id: 'stable-video-diffusion',
            name: 'Stable Video Diffusion',
            description: 'Best for general purpose video generation. Balanced speed and quality.',
            color: 'from-orange-500 to-red-500'
        },
        {
            id: 'zeroscope-v2',
            name: 'Zeroscope v2',
            description: 'High quality, cinematic output. Optimized for 16:9 aspect ratio.',
            color: 'from-blue-500 to-indigo-500'
        },
        {
            id: 'animate-diff',
            name: 'AnimateDiff',
            description: 'Great for stylized and artistic animations. Supports various styles.',
            color: 'from-pink-500 to-rose-500'
        }
    ];

    const handleGenerate = async () => {
        if (!prompt) return;
        setLoading(true);
        try {
            const video = await generateVideo(prompt, selectedModel);
            addVideo({
                ...video,
                createdAt: new Date(video.createdAt),
            });
            setPrompt('');
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto p-8 max-w-4xl">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
            >
                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-bold tracking-tight gradient-text">
                        AI Video Studio
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        Transform your text into stunning videos with AI.
                    </p>
                </div>

                <div className="glass p-8 rounded-2xl space-y-8">
                    <div className="space-y-4">
                        <label className="text-sm font-medium text-muted-foreground">Select AI Model</label>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {models.map((model) => (
                                <div
                                    key={model.id}
                                    onClick={() => setSelectedModel(model.id)}
                                    className={`cursor-pointer relative p-4 rounded-xl border transition-all duration-200 ${selectedModel === model.id
                                            ? 'border-white/50 bg-white/10 ring-1 ring-white/20'
                                            : 'border-white/10 bg-black/20 hover:bg-white/5'
                                        }`}
                                >
                                    <div className={`absolute top-0 left-0 w-1 h-full rounded-l-xl bg-gradient-to-b ${model.color} opacity-80`} />
                                    <div className="pl-3">
                                        <h3 className="font-semibold text-sm mb-1">{model.name}</h3>
                                        <p className="text-xs text-muted-foreground leading-relaxed">
                                            {model.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <label className="text-sm font-medium text-muted-foreground">Prompt</label>
                        <div className="flex gap-4">
                            <Input
                                placeholder="Describe your video idea..."
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                className="text-lg h-12 bg-secondary/50 border-white/10"
                            />
                            <Button
                                size="lg"
                                variant="premium"
                                onClick={handleGenerate}
                                disabled={loading || !prompt}
                                className="min-w-[140px]"
                            >
                                {loading ? (
                                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                ) : (
                                    <Sparkles className="mr-2 h-5 w-5" />
                                )}
                                Generate
                            </Button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
