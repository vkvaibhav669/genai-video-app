import { Video } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Play, Trash2, Edit } from 'lucide-react';
import Link from 'next/link';

interface VideoCardProps {
    video: Video;
    onDelete: (id: string) => void;
}

export function VideoCard({ video, onDelete }: VideoCardProps) {
    return (
        <div className="group relative rounded-xl overflow-hidden border border-white/10 bg-secondary/20">
            <div className="aspect-video bg-black relative">
                <video
                    src={video.url}
                    className="w-full h-full object-cover"
                    controls
                />
            </div>
            <div className="p-4">
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                    {video.prompt}
                </p>
                <div className="flex justify-between items-center gap-2">
                    <Link href={`/editor?id=${video.id}`} className="flex-1">
                        <Button variant="outline" size="sm" className="w-full">
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                        </Button>
                    </Link>
                    <Button
                        variant="destructive"
                        size="icon"
                        className="h-9 w-9"
                        onClick={() => onDelete(video.id)}
                    >
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
