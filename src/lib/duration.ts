const ISO_DURATION_REGEX = /^PT(\d+)M(\d+)S$/;

export function parseIsoDurationToSeconds(iso: string): number {
    const match = ISO_DURATION_REGEX.exec(iso.trim());
    if (!match) return 0;

    const minutes = Number.parseInt(match[1], 10);
    const seconds = Number.parseInt(match[2], 10);
    return minutes * 60 + seconds;
}

export function formatSecondsToMmSs(totalSeconds: number): string {
    if (!Number.isFinite(totalSeconds) || totalSeconds <= 0) return '';

    const rounded = Math.floor(totalSeconds);
    const minutes = Math.floor(rounded / 60);
    const seconds = rounded % 60;
    return `${minutes.toString()}:${seconds.toString().padStart(2, '0')}`;
}

export function formatTrackDuration(iso?: string): string {
    if (!iso) return '';
    return formatSecondsToMmSs(parseIsoDurationToSeconds(iso));
}

export function getTotalAlbumDuration(tracks?: readonly { duration?: string }[]): string {
    if (!tracks || tracks.length === 0) return '';

    let totalSeconds = 0;
    for (const track of tracks) {
        if (track.duration) {
            totalSeconds += parseIsoDurationToSeconds(track.duration);
        }
    }

    return formatSecondsToMmSs(totalSeconds);
}
