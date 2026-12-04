import { useState, useEffect, useRef } from 'preact/hooks';

const CAROUSEL_INTERVAL_MS = 4000;
// Doit suivre le `duration-500` de la piste.
const TRANSITION_MS = 500;

interface CarouselImage {
  src: string;
  srcSet?: string;
  width: number;
  height: number;
}

interface ImageCarouselProps {
  images: CarouselImage[];
  title: string;
}

export default function ImageCarousel({ images, title }: ImageCarouselProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const isTransitioningRef = useRef(false);

  const imageCount = images.length;

  useEffect(() => {
    if (imageCount <= 1 || isHovered) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % imageCount);
    }, CAROUSEL_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [imageCount, isHovered]);

  const goToImage = (index: number) => {
    if (isTransitioningRef.current || index === currentImageIndex) return;

    // Le ref verrouille tout de suite (deux clics avant le prochain rendu),
    // l'état désactive les boutons le temps de la transition CSS.
    isTransitioningRef.current = true;
    setIsTransitioning(true);
    setCurrentImageIndex(index);

    setTimeout(() => {
      isTransitioningRef.current = false;
      setIsTransitioning(false);
    }, TRANSITION_MS);
  };

  const step = (delta: 1 | -1) => goToImage((currentImageIndex + delta + imageCount) % imageCount);

  return (
    <div class="mb-16">
      <h3 class="text-lg font-gaming text-cyan-400 mb-6 tracking-wider">
        CAPTURES D&apos;ÉCRAN
      </h3>
      <div class="w-full flex justify-center">
        <div
          class="relative w-full rounded-xl overflow-hidden shadow-2xl cursor-default aspect-[16/9]"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div
            class="flex h-full transition-transform duration-500 ease-in-out"
            style={{
              width: `${imageCount * 100}%`,
              transform: `translateX(-${(currentImageIndex * 100) / imageCount}%)`,
            }}
          >
            {images.map((image, index) => (
              <div
                key={image.src}
                class="relative flex-shrink-0 h-full w-full"
                style={{ width: `${100 / imageCount}%` }}
              >
                <img
                  src={image.src}
                  srcset={image.srcSet}
                  sizes="(max-width: 895px) calc(100vw - 32px), 768px"
                  width={image.width}
                  height={image.height}
                  alt={`${title} - Screenshot ${index + 1}`}
                  class="absolute inset-0 w-full h-full object-cover"
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
              </div>
            ))}
          </div>

          {!isHovered && (
            <div class="absolute top-4 left-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-white/70 text-xs font-gaming">
              AUTO-PLAY
            </div>
          )}

          <button
            onClick={() => step(-1)}
            disabled={isTransitioning}
            aria-label="Image précédente"
            class="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full bg-black/70 backdrop-blur-sm text-white hover:bg-black/90 hover:text-cyan-300 transition-all duration-200 disabled:opacity-50 cursor-pointer"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => step(1)}
            disabled={isTransitioning}
            aria-label="Image suivante"
            class="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full bg-black/70 backdrop-blur-sm text-white hover:bg-black/90 hover:text-cyan-300 transition-all duration-200 disabled:opacity-50 cursor-pointer"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Pastilles de 12px, mais zone cliquable de 24px : le minimum
              recommandé pour une cible tactile (WCAG 2.5.8). */}
          <div class="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex">
            {images.map((image, index) => (
              <button
                key={image.src}
                onClick={() => goToImage(index)}
                disabled={isTransitioning}
                aria-label={`Aller à l'image ${index + 1}`}
                class="group w-6 h-6 flex items-center justify-center cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  class={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentImageIndex ? 'bg-cyan-300 scale-125' : 'bg-white/70 group-hover:bg-white/90'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
