"use client";

import React, { useEffect, useRef, useState } from "react";

/** Keeps the space (and the #id menu links scroll to) and mounts its content shortly before it is reached. */
export const LazySection: React.FC<{ id: string; className?: string; children: React.ReactNode }> = ({
  id,
  className,
  children,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setShow(true);
        io.disconnect();
      },
      { rootMargin: "900px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} id={id} className={`scroll-mt-12 ${className ?? ""}`}>
      {show && children}
    </div>
  );
};
