// @ts-nocheck
let ffmpeg: any = null;

export async function getFFmpeg() {
    if (ffmpeg) {
        return ffmpeg;
    }

    // Wait for scripts to load if they haven't yet
    if (!window.FFmpeg) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    const { FFmpeg } = window.FFmpeg;
    const { toBlobURL } = window.FFmpegUtil;

    ffmpeg = new FFmpeg();

    if (!ffmpeg.loaded) {
        const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd';
        await ffmpeg.load({
            coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
            wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
        });
    }

    return ffmpeg;
}
