
"use client";

import { useEffect, useState, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { getFFmpeg } from '@/lib/ffmpeg';
import { Loader2, Scissors, Save } from 'lucide-react';
import { Input } from '@/components/ui/input';

// Helper to get fetchFile from global
const fetchFile = async (data: string | File | Blob) => {
    // @ts-ignore
    return window.FFmpegUtil.fetchFile(data);
};

export default function EditorPage() {
    const searchParams = useSearchParams();
    const id = searchParams.get('id');
    const { videos } = useAppStore();
    const video = videos.find((v) => v.id === id);

    const [ready, setReady] = useState(false);
    const [processing, setProcessing] = useState(false);
    const [videoSrc, setVideoSrc] = useState<string | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);

    // Editing state
    const [startTime, setStartTime] = useState(0);
    const [endTime, setEndTime] = useState(10); // Default 10s

    // Text Overlay state
    const [overlayText, setOverlayText] = useState('');
    const [applyingText, setApplyingText] = useState(false);

    useEffect(() => {
        if (video) {
            setVideoSrc(video.url);
            load();
        }
    }, [video]);

    const load = async () => {
        const ffmpeg = await getFFmpeg();
        setReady(true);
    };

    const handleTrim = async () => {
        if (!video || !ready) return;
        setProcessing(true);
        try {
            const ffmpeg = await getFFmpeg();
            const inputName = 'input.mp4';
            const outputName = 'output.mp4';

            // Write file to memory
            await ffmpeg.writeFile(inputName, await fetchFile(video.url));

            // Run trim command
            // -ss start_time -t duration -i input -c copy output
            const duration = endTime - startTime;
            await ffmpeg.exec([
                '-ss', startTime.toString(),
                '-i', inputName,
                '-t', duration.toString(),
                '-c', 'copy',
                outputName
            ]);

            // Read result
            const data = await ffmpeg.readFile(outputName);
            const url = URL.createObjectURL(
                new Blob([data as any], { type: 'video/mp4' })
            );
            setVideoSrc(url);
        } catch (error) {
            console.error(error);
        } finally {
            setProcessing(false);
        }
    };

    const handleApplyText = async () => {
        if (!video || !ready || !overlayText) return;
        setProcessing(true);
        setApplyingText(true);
        try {
            const ffmpeg = await getFFmpeg();
            const inputName = 'input.mp4';
            const outputName = 'output.mp4';
            const fontName = 'arial.ttf';

            // Write file to memory
            await ffmpeg.writeFile(inputName, await fetchFile(video.url));

            // Load font
            const fontUrl = 'https://raw.githubusercontent.com/ffmpegwasm/testdata/master/arial.ttf';
            await ffmpeg.writeFile(fontName, await fetchFile(fontUrl));

            // Run drawtext command
            // drawtext=fontfile=arial.ttf:text='Hello':fontcolor=white:fontsize=24:x=(w-text_w)/2:y=(h-text_h)/2
            await ffmpeg.exec([
                '-i', inputName,
                '-vf', `drawtext=fontfile=${fontName}:text='${overlayText}':fontcolor=white:fontsize=48:x=(w-text_w)/2:y=(h-text_h)/2:box=1:boxcolor=black@0.5:boxborderw=5`,
                '-c:a', 'copy',
                outputName
            ]);

            // Read result
            const data = await ffmpeg.readFile(outputName);
            const url = URL.createObjectURL(
                new Blob([data as any], { type: 'video/mp4' })
            );
            setVideoSrc(url);
        } catch (error) {
            console.error(error);
        } finally {
            setProcessing(false);
            setApplyingText(false);
        }
    };

    if (!video) return <div className="p-8">Video not found</div>;

    return (
        <div className="container mx-auto p-8 h-[calc(100vh-80px)] flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Editor: {video.prompt}</h1>
                <Button variant="default" disabled={processing}>
                    <Save className="mr-2 h-4 w-4" />
                    Save Copy
                </Button>
            </div>

            <div className="flex-1 grid grid-cols-3 gap-6">
                <div className="col-span-2 bg-black rounded-xl overflow-hidden relative flex items-center justify-center">
                    {videoSrc && (
                        <video
                            ref={videoRef}
                            src={videoSrc}
                            controls
                            className="max-h-full max-w-full"
                        />
                    )}
                    {processing && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10">
                            <div className="text-center">
                                <Loader2 className="h-10 w-10 animate-spin text-white mx-auto mb-2" />
                                <p className="text-white text-sm">{applyingText ? 'Adding Text...' : 'Processing...'}</p>
                            </div>
                        </div>
                    )}
                </div>

                <div className="glass p-6 rounded-xl space-y-8">
                    <h2 className="text-xl font-semibold">Tools</h2>

                    {/* Trim Section */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                            <Scissors className="h-4 w-4" /> Trim
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs mb-1 block">Start (s)</label>
                                <Input
                                    type="number"
                                    value={startTime}
                                    onChange={(e) => setStartTime(Number(e.target.value))}
                                />
                            </div>
                            <div>
                                <label className="text-xs mb-1 block">End (s)</label>
                                <Input
                                    type="number"
                                    value={endTime}
                                    onChange={(e) => setEndTime(Number(e.target.value))}
                                />
                            </div>
                        </div>
                        <Button
                            onClick={handleTrim}
                            disabled={!ready || processing}
                            className="w-full"
                            variant="secondary"
                        >
                            Apply Trim
                        </Button>
                    </div>

                    {/* Text Overlay Section */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                            <span className="font-serif font-bold">T</span> Text Overlay
                        </h3>
                        <div>
                            <label className="text-xs mb-1 block">Text</label>
                            <Input
                                value={overlayText}
                                onChange={(e) => setOverlayText(e.target.value)}
                                placeholder="Enter text..."
                            />
                        </div>
                        <Button
                            onClick={handleApplyText}
                            disabled={!ready || processing || !overlayText}
                            className="w-full"
                            variant="secondary"
                        >
                            Add Text
                        </Button>
                    </div>

                    {!ready && (
                        <div className="text-sm text-yellow-500 bg-yellow-500/10 p-2 rounded">
                            Loading video engine...
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
