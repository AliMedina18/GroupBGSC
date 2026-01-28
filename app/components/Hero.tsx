"use client";
import { Button } from "@/app/components/ui/button";
import { motion } from "motion/react";
import { useEffect, useState, useRef } from "react";
import { ArrowRight, Sparkles, TrendingUp, Shield, Zap } from "lucide-react";

interface HeroStatItem {
  startValue: number;
  endValue: number;
  suffix: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  is247?: boolean;
}

const heroStats: HeroStatItem[] = [
  {
    startValue: 0,
    endValue: 300,
    suffix: "%",
    label: "Incremento Promedio en ROI",
    icon: TrendingUp,
  },
  {
    startValue: 50,
    endValue: 99.9,
    suffix: "%",
    label: "Uptime Garantizado",
    icon: Shield,
  },
  {
    startValue: 0,
    endValue: 24,
    suffix: "/7",
    label: "Soporte Enterprise",
    icon: Zap,
    is247: true,
  },
];

function AnimatedHeroStat({ stat }: { stat: HeroStatItem }) {
  const [value, setValue] = useState(stat.startValue);
  const ref = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          let startTime: number | null = null;
          const duration = 2000;

          const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime;
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentValue =
              stat.startValue + (stat.endValue - stat.startValue) * easeOutQuart;

            setValue(currentValue);

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setValue(stat.endValue);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    const currentRef = ref.current;

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [stat, hasAnimated]);

  const formatValue = (val: number) => {
    if (stat.is247) {
      return Math.floor(val);
    }
    if (stat.suffix === "%") {
      return val >= 90 ? val.toFixed(1) : Math.floor(val);
    }
    return Math.floor(val);
  };

  return (
    <div ref={ref} className="text-3xl mb-2 text-foreground font-bold">
      {stat.is247 ? "" : "+"}
      {formatValue(value)}
      {stat.suffix}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white pt-20">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[24px_24px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full mb-8"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary uppercase tracking-wide">Ecosistema Digital Empresarial</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl mb-8 text-foreground leading-tight tracking-tight"
          >
            Soluciones Digitales para{" "}
            <span className="text-primary">Empresas Líderes</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl sm:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Grupo BGSC proporciona infraestructura tecnológica de nivel empresarial para optimizar operaciones, reducir costos y maximizar el retorno de inversión.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
          >
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white px-10 py-7 text-lg"
            >
              Solicitar Demo
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="px-10 py-7 text-lg border-2 border-foreground text-foreground hover:bg-foreground hover:text-white"
            >
              Hablar con Ventas
            </Button>
          </motion.div>

          {/* Feature Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid md:grid-cols-3 gap-6 mt-16"
          >
            {heroStats.map((stat, index) => (
              <div
                key={index}
                className="bg-white border-2 border-border p-8 rounded-lg hover:border-primary/50 transition-colors"
              >
                <stat.icon className="w-8 h-8 text-primary mb-4 mx-auto" />
                <AnimatedHeroStat stat={stat} />
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}