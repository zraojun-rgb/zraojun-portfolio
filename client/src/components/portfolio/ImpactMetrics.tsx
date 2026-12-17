import { useEffect, useRef, useState } from "react";
import { METRICS, type MetricItem } from "@client/src/data/portfolio";

const MetricCard = ({ metric, index }: { metric: MetricItem; index: number }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [value, setValue] = useState<number>(0);

  useEffect((): (() => void) => {
    const node: HTMLDivElement | null = ref.current;
    if (!node) {
      return (): void => undefined;
    }
    let frame: number = 0;
    const observer: IntersectionObserver = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]): void => {
        if (!entries[0]?.isIntersecting) {
          return;
        }
        const start: number = performance.now();
        const duration: number = 800 + index * 120;
        const animate = (time: number): void => {
          const progress: number = Math.min((time - start) / duration, 1);
          const eased: number = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(metric.value * eased));
          if (progress < 1) {
            frame = requestAnimationFrame(animate);
          }
        };
        frame = requestAnimationFrame(animate);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return (): void => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [index, metric.value]);

  return (
    <div ref={ref} className="group border-l border-white/15 px-5 py-5 md:px-8">
      <div className="text-4xl font-black tracking-[-0.05em] text-[#c7f46b] md:text-5xl">
        {String(value).padStart(2, "0")}
        <span className="text-xl">{metric.suffix}</span>
      </div>
      <p className="mt-3 text-sm font-bold text-white">{metric.label}</p>
      <p className="mt-1 text-xs text-white/45">{metric.note}</p>
    </div>
  );
};

const ImpactMetrics = () => {
  return (
    <section className="bg-[#0c292b] py-8 text-white md:py-10" aria-label="成果数据">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-y-4 px-2 md:px-8 lg:grid-cols-4 lg:px-12">
        {METRICS.map((metric: MetricItem, index: number) => (
          <MetricCard key={metric.label} metric={metric} index={index} />
        ))}
      </div>
    </section>
  );
};

export default ImpactMetrics;
