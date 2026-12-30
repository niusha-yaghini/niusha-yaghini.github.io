"use client";

import Image from "next/image";
import { createContext, useContext, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { Project, Screenshot } from "@/content/projects";
import styles from "./Screenshots.module.css";

const OpenScreenshot = createContext<((src: string) => void) | null>(null);

export function ScreenshotFigure({
  image,
  frame,
}: {
  image: Screenshot;
  frame?: Project["frame"];
}) {
  const open = useContext(OpenScreenshot);
  const { src, alt, width, height, caption } = image;
  if (!open) throw new Error("ScreenshotFigure requires a ScreenshotGallery");

  return (
    <figure className={styles.figure}>
      <button
        type="button"
        className={styles.enlarge}
        onClick={() => open(src)}
        aria-haspopup="dialog"
        aria-label={"Enlarge screenshot — " + alt}
      >
        <span className={styles.preview} data-frame={frame}>
          <Image src={src} alt={alt} width={width} height={height} />
        </span>
      </button>
      <figcaption className="mt-3 flex items-start gap-2 text-sm text-muted">
        <Maximize2 size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
        {caption}
      </figcaption>
    </figure>
  );
}

export function ScreenshotGallery({
  screenshots,
  children,
}: {
  screenshots: Project["screenshots"];
  children: React.ReactNode;
}) {
  const images = [screenshots.overview, ...(screenshots.workflow ?? [])];
  if (screenshots.implementation) images.push(screenshots.implementation);

  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const current = images[index];

  function select(next: number) {
    setZoom(false);
    setIndex((next + images.length) % images.length);
  }

  function open(src: string) {
    select(images.findIndex((item) => item.src === src));
    dialog.current?.showModal();
  }

  return (
    <OpenScreenshot.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        className={styles.viewer}
        aria-label="Project screenshots"
        onKeyDown={(event) => {
          if (zoom || images.length < 2) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            select(index + (event.key === "ArrowLeft" ? -1 : 1));
          }
        }}
      >
        <div className={styles.controls}>
          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous screenshot"
                onClick={() => select(index - 1)}
              >
                <ChevronLeft />
              </button>
              <span className="font-mono text-sm">
                {index + 1} / {images.length}
              </span>
              <button
                type="button"
                aria-label="Next screenshot"
                onClick={() => select(index + 1)}
              >
                <ChevronRight />
              </button>
            </>
          )}
          <button
            type="button"
            className="ml-auto"
            aria-label={zoom ? "Fit screenshot" : "View original size"}
            onClick={() => setZoom(!zoom)}
          >
            {zoom ? <ZoomOut /> : <ZoomIn />}
          </button>
          <button
            type="button"
            aria-label="Close screenshots"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <div
          key={current.src}
          className={styles.viewport}
          data-zoom={zoom}
          tabIndex={zoom ? 0 : undefined}
        >
          <Image
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
          />
        </div>
        <p className="text-sm" aria-live="polite">
          {current.caption}
        </p>
      </dialog>
    </OpenScreenshot.Provider>
  );
}
