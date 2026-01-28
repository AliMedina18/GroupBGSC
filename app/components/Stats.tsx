"use client";
import { motion, useInView } from "motion/react";
import { useEffect, useState, useRef } from "react";

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

const stats: StatItem[] = [
  {
    value: 500,
    suffix: "+",
    label: "Clientes Empresariales",
    sublabel: "Fortune 500 y empresas líderes",
  },
  {
    value: 99.9,
    suffix: "%",
    label: "SLA Garantizado",
    sublabel: "Uptime certificado y auditado",
  },
  {
    value: 14,
    suffix: "",
    label: "Países de Operación",
    sublabel: "Cobertura global empresarial",
  },
  {
    value: 300,
    suffix: "M+",
    label: "ROI Generado",
    sublabel: "Para nuestros clientes en 2026",
  },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const duration = 2000; // 2 seconds
    const startValue = 0;
    const endValue = value;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = startValue + (endValue - startValue) * easeOutQuart;

      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(endValue);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value]);

  const formatNumber = (num: number) => {
    if (suffix === "%") {
      return num.toFixed(1);
    }
    return Math.floor(num).toLocaleString();
  };

  return (
    <div ref={ref} className="text-4xl sm:text-5xl lg:text-6xl mb-3 text-primary font-bold">
      {formatNumber(count)}
      {suffix}
    </div>
  );
}

export function Stats() {
  return (
    <section id="resultados" className="py-16 sm:py-20 lg:py-24 bg-foreground text-white relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
            Métricas de Desempeño Comprobadas
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Cifras auditadas y verificadas por terceros independientes
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center border-2 border-white/10 p-6 sm:p-8 rounded-lg bg-white/5 hover:bg-white/10 hover:border-primary/30 transition-all"
            >
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <div className="text-lg sm:text-xl mb-2 font-semibold">{stat.label}</div>
              <div className="text-xs sm:text-sm text-gray-400">{stat.sublabel}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}