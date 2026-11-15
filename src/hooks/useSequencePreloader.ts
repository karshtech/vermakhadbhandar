import { useState, useEffect, useRef, useCallback } from 'react';

export interface FrameInfo {
  index: number;
  frameNumber: number;
  filename: string;
  path: string;
  timestamp: number;
  sizeBytes: number;
}

export interface SequenceManifest {
  version: string;
  sourceVideo: {
    filename: string;
    durationSeconds: number;
    originalWidth: number;
    originalHeight: number;
    originalFps: number;
    originalSizeBytes: number;
    codec: string;
  };
  sequence: {
    extractionFps: number;
    dimensions: {
      width: number;
      height: number;
      aspectRatio: string;
    };
    format: string;
    quality: number;
    totalFrames: number;
    durationSeconds: number;
    totalSizeBytes: number;
    averageFrameSizeBytes: number;
    contactSheet: string;
    frames: FrameInfo[];
  };
}

export interface UseSequencePreloaderOptions {
  manifestUrl?: string;
  initialPreloadCount?: number;
  chunkSize?: number;
  autoLoadRemaining?: boolean;
  maxCachedFrames?: number;
}

const DEFAULT_FIRST_FRAME_PATH = '/images/hero/sequence/frame_0001.webp';

/**
 * Intelligent progressive preloader for scroll-driven video frame sequences.
 * 1. Loads first critical frame immediately without waiting for manifest.
 * 2. Fetches sequence manifest in the background.
 * 3. Preloads only a narrow window around the user's active scroll position.
 * 4. Yields network during initial page load and defers background sequence loading until idle.
 * 5. Bounded sliding-window cache to protect low-memory mobile devices.
 * 6. Gracefully falls back to nearest loaded frame during rapid scrubbing.
 */
export function useSequencePreloader(options: UseSequencePreloaderOptions = {}) {
  const {
    manifestUrl = '/images/hero/sequence/manifest.json',
    initialPreloadCount = 1,
    chunkSize = 3,
    autoLoadRemaining = true,
    maxCachedFrames = 28,
  } = options;

  const [manifest, setManifest] = useState<SequenceManifest | null>(null);
  const [loadedCount, setLoadedCount] = useState<number>(1);
  const [isFirstFrameLoaded, setIsFirstFrameLoaded] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const imagesCacheRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const loadingIndicesRef = useRef<Set<number>>(new Set());
  const lastActiveIndexRef = useRef<number>(0);
  const isDestroyedRef = useRef<boolean>(false);
  const activeDownloadsRef = useRef<number>(0);
  const userHasScrolledRef = useRef<boolean>(false);

  // Initialize frame 0 immediately from known static path
  useEffect(() => {
    isDestroyedRef.current = false;
    if (!imagesCacheRef.current.has(0)) {
      const img0 = new Image();
      img0.src = DEFAULT_FIRST_FRAME_PATH;
      img0.onload = () => {
        if (!isDestroyedRef.current) {
          imagesCacheRef.current.set(0, img0);
          setIsFirstFrameLoaded(true);
        }
      };
    }
  }, []);

  // Fetch manifest non-competitively
  useEffect(() => {
    isDestroyedRef.current = false;
    let cancelled = false;

    // Fetch manifest immediately on user interaction, or defer until idle after initial load
    let hasTriggered = false;
    const triggerFetch = () => {
      if (hasTriggered) return;
      hasTriggered = true;
      fetchManifest();
    };

    const fetchManifest = () => {
      fetch(manifestUrl)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status} fetching sequence manifest`);
          return res.json() as Promise<SequenceManifest>;
        })
        .then((data) => {
          if (!cancelled && !isDestroyedRef.current) {
            setManifest(data);
          }
        })
        .catch((err) => {
          if (!cancelled && !isDestroyedRef.current) {
            setError(err.message);
          }
        });
    };

    window.addEventListener('scroll', triggerFetch, { passive: true, once: true });
    window.addEventListener('touchmove', triggerFetch, { passive: true, once: true });
    window.addEventListener('pointerdown', triggerFetch, { passive: true, once: true });

    const idleTimeout = setTimeout(() => {
      if ('requestIdleCallback' in window) {
        (window as any).requestIdleCallback(triggerFetch);
      } else {
        triggerFetch();
      }
    }, 4500);

    return () => {
      cancelled = true;
      isDestroyedRef.current = true;
      window.removeEventListener('scroll', triggerFetch);
      window.removeEventListener('touchmove', triggerFetch);
      window.removeEventListener('pointerdown', triggerFetch);
      clearTimeout(idleTimeout);
    };
  }, [manifestUrl]);

  // Load a single frame with concurrency control and bounded sliding window
  const loadSingleFrame = useCallback(
    (index: number, frames: FrameInfo[]): Promise<HTMLImageElement | null> => {
      if (imagesCacheRef.current.has(index)) {
        return Promise.resolve(imagesCacheRef.current.get(index)!);
      }
      if (loadingIndicesRef.current.has(index) || index < 0 || index >= frames.length) {
        return Promise.resolve(null);
      }

      // Limit concurrent frame fetches to at most 3 to keep mobile network free
      if (activeDownloadsRef.current >= 3 && index !== 0) {
        return Promise.resolve(null);
      }

      loadingIndicesRef.current.add(index);
      activeDownloadsRef.current++;
      const frameInfo = frames[index];

      return new Promise((resolve) => {
        const img = new Image();
        img.src = frameInfo.path;

        const onDone = async () => {
          activeDownloadsRef.current = Math.max(0, activeDownloadsRef.current - 1);
          loadingIndicesRef.current.delete(index);
          if (isDestroyedRef.current) return resolve(null);

          try {
            if ('decode' in img) {
              await img.decode();
            }
          } catch {
            // Ignore decode failures on older browsers
          }
          if (isDestroyedRef.current) return resolve(null);

          // Evict furthest frames if cache exceeds maxCachedFrames (Frame 0 is permanently pinned)
          if (imagesCacheRef.current.size >= maxCachedFrames) {
            let furthestIdx = -1;
            let maxDist = -1;
            const current = lastActiveIndexRef.current;
            for (const cachedIdx of imagesCacheRef.current.keys()) {
              if (cachedIdx === 0) continue; // Keep poster frame 0 always pinned
              const dist = Math.abs(cachedIdx - current);
              if (dist > maxDist) {
                maxDist = dist;
                furthestIdx = cachedIdx;
              }
            }
            if (furthestIdx !== -1 && maxDist > 8) {
              const evicted = imagesCacheRef.current.get(furthestIdx);
              if (evicted) {
                evicted.src = ''; // Release browser memory
              }
              imagesCacheRef.current.delete(furthestIdx);
            }
          }

          imagesCacheRef.current.set(index, img);
          setLoadedCount(imagesCacheRef.current.size);
          if (index === 0) setIsFirstFrameLoaded(true);
          resolve(img);
        };

        img.onload = onDone;
        img.onerror = () => {
          activeDownloadsRef.current = Math.max(0, activeDownloadsRef.current - 1);
          loadingIndicesRef.current.delete(index);
          resolve(null);
        };
      });
    },
    [maxCachedFrames]
  );

  // Preload a targeted window of frames around the current scrubbing position
  const preloadWindow = useCallback(
    (centerIndex: number, frames: FrameInfo[]) => {
      userHasScrolledRef.current = true;
      const total = frames.length;
      // Preload slightly behind and ahead in direction of scroll
      const start = Math.max(0, centerIndex - 2);
      const end = Math.min(total, centerIndex + 6);
      for (let i = start; i < end; i++) {
        if (!imagesCacheRef.current.has(i) && !loadingIndicesRef.current.has(i)) {
          loadSingleFrame(i, frames);
        }
      }
    },
    [loadSingleFrame]
  );

  // Deferred progressive background loader: Only runs when idle or after user initiates scrolling
  useEffect(() => {
    if (!manifest) return;
    const frames = manifest.sequence.frames;
    const total = frames.length;
    let isCancelled = false;

    async function loadInitialBurst() {
      // 1. Ensure frame 0 is cached
      await loadSingleFrame(0, frames);

      // 2. Load small opening burst (e.g. frames 1..3)
      const burstLimit = Math.min(initialPreloadCount, total);
      for (let i = 1; i < burstLimit; i++) {
        if (isCancelled) return;
        await loadSingleFrame(i, frames);
      }

      // Subsequent frames are dynamically preloaded around the user's active scroll
      // position via preloadWindow() during scrub, keeping the main thread free.
    }

    loadInitialBurst();

    return () => {
      isCancelled = true;
    };
  }, [manifest, initialPreloadCount, loadSingleFrame]);

  // Retrieve best available frame (exact or nearest loaded fallback)
  const getFrame = useCallback(
    (targetIndex: number): HTMLImageElement | null => {
      const clampedIndex = Math.max(0, Math.round(targetIndex));
      lastActiveIndexRef.current = clampedIndex;

      // Exact match in cache
      if (imagesCacheRef.current.has(clampedIndex)) {
        if (manifest) {
          preloadWindow(clampedIndex, manifest.sequence.frames);
        }
        return imagesCacheRef.current.get(clampedIndex)!;
      }

      // If requested frame isn't loaded yet, find nearest loaded frame to prevent visual blanking
      let bestDist = Infinity;
      let bestImg: HTMLImageElement | null = null;

      for (const [idx, img] of imagesCacheRef.current.entries()) {
        const dist = Math.abs(idx - clampedIndex);
        if (dist < bestDist) {
          bestDist = dist;
          bestImg = img;
        }
      }

      // Trigger lazy load of target frame and surrounding window
      if (manifest) {
        preloadWindow(clampedIndex, manifest.sequence.frames);
      }

      return bestImg;
    },
    [manifest, preloadWindow]
  );

  return {
    manifest,
    isReady: isFirstFrameLoaded,
    totalFrames: manifest?.sequence.totalFrames || 120,
    loadedCount,
    loadProgress: manifest ? loadedCount / manifest.sequence.totalFrames : 0,
    error,
    getFrame,
  };
}
