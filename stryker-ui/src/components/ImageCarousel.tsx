import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export type CarouselImage = { src: string; alt: string };

type Props = {
  images: CarouselImage[];
  intervalMs?: number;
  className?: string;
};

export default function ImageCarousel({
  images,
  intervalMs = 5000,
  className,
}: Props) {
  const [index, setIndex] = useState(0);
  const count = images.length;

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((v) => (v + 1) % count);
    }, intervalMs);
    return () => clearInterval(id);
  }, [count, intervalMs]);

  const current = useMemo(() => images[index], [images, index]);

  return (
    <div
      className={"relative w-full h-full overflow-hidden " + (className ?? "")}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current.src}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={current.src}
            alt={current.alt}
            fill
            className="object-cover"
            priority
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.00) 35%)",
            }}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
