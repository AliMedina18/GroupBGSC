"use client";

import { motion } from "motion/react";
import { useEffect, useState, useRef } from "react";
import {
  TrendingUp,
  DollarSign,
  Clock,
  Users,
  Award,
  LineChart,
  LucideIcon,
} from "lucide-react";

interface BenefitItem {
  startValue: number;
  endValue: number;
  suffix: string;
  label: string;
  description: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
  isTime?: boolean;
  isCertification?: boolean;
}

const benefits: BenefitItem[] = [
  {
    startValue: 23,
    endValue: 73,
    suffix: "%",
    label: "Reducción de Costos",
    description: "Optimización operativa comprobada",
    icon: DollarSign,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    startValue: 4.2,
    endValue: 5.2,
    suffix: "x",
    label: "ROI Promedio",
    description: "Retorno en 12 meses",
    icon: TrendingUp,
    color: "text-primary",
    bgColor: "bg-purple-50",
  },
  {
    startValue: 20,
    endValue: 89,
    suffix: "%",
    label: "Automatización",
    description: "De procesos manuales",
    icon: Clock,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    startValue: 1,
    endValue: 2.5,
    suffix: "hrs",
    label: "Tiempo de Respuesta",
    description: "Soporte técnico promedio",
    icon: Users,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    isTime: true,
  },
  {
    startValue: 0,
    endValue: 0,
    suffix: "",
    label: "Certificaciones",
    description: "SOC 2 Type II, PCI DSS",
    icon: Award,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    isCertification: true,
  },
  {
    startValue: 50,
    endValue: 99.97,
    suffix: "%",
    label: "Uptime Real",
    description: "Último año auditado",
    icon: LineChart,
    color: "text-emerald-600",
    bgColor: "bg-emerald-50",
  },
];

function AnimatedMetric({ benefit }: { benefit: BenefitItem }) {
  const [value, setValue] = useState(benefit.startValue);
  const [certIndex, setCertIndex] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  const certifications = ["ISO 27001", "ISO 9001", "ISO 22301", "SOC 2"];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          // Animate certification rotation
          if (benefit.isCertification) {
            let currentIndex = 0;
            const certInterval = setInterval(() => {
              currentIndex = (currentIndex + 1) % certifications.length;
              setCertIndex(currentIndex);
            }, 2000);
            return () => clearInterval(certInterval);
          }

          // Animate number counter
          let startTime: number | null = null;
          const duration = 2500;

          const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime;
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentValue =
              benefit.startValue + (benefit.endValue - benefit.startValue) * easeOutQuart;

            setValue(currentValue);

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setValue(benefit.endValue);
            }
          };

          if (!benefit.isCertification) {
            requestAnimationFrame(animate);
          }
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
  }, [benefit, certifications.length, hasAnimated]);

  const formatValue = (val: number) => {
    if (benefit.isTime) {
      return val.toFixed(1);
    }
    if (benefit.suffix === "%") {
      return val.toFixed(benefit.endValue >= 90 ? 2 : 0);
    }
    if (benefit.suffix === "x") {
      return val.toFixed(1);
    }
    return Math.floor(val).toString();
  };

  return (
    <div ref={ref} className={`text-4xl mb-2 ${benefit.color} font-bold`}>
      {benefit.isCertification ? (
        <span className="text-2xl">{certifications[certIndex]}</span>
      ) : (
        <>
          {formatValue(value)}
          {benefit.suffix}
        </>
      )}
    </div>
  );
}

const features = [
  "Implementación completa en 30 días hábiles con metodología certificada",
  "Dashboard ejecutivo con +200 KPIs personalizables en tiempo real",
  "Integración nativa con SAP, Oracle, Salesforce y Microsoft Dynamics",
  "Data centers en 4 continentes con redundancia geográfica",
  "Cumplimiento GDPR, HIPAA, SOX y regulaciones locales",
  "Equipo dedicado de account management y soporte técnico 24/7",
];

export function Benefits() {
  return (
    <section id="beneficios" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-secondary rounded-full mb-4">
            <span className="text-sm text-primary uppercase tracking-wide">Métricas de Performance</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl mb-6 text-foreground">
            Impacto Medible en su <span className="text-primary">Operación</span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Datos verificados de implementaciones en los últimos 24 meses
          </p>
        </motion.div>

        {/* Metrics Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white border-2 border-border p-8 rounded-lg hover:border-primary/30 hover:shadow-lg transition-all"
            >
              <div className={`w-12 h-12 ${benefit.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                <benefit.icon className={`w-6 h-6 ${benefit.color}`} />
              </div>
              <AnimatedMetric benefit={benefit} />
              <div className="text-lg text-foreground mb-1">{benefit.label}</div>
              <div className="text-sm text-muted-foreground">{benefit.description}</div>
            </motion.div>
          ))}
        </div>

        {/* Features List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-linear-to-br from-muted/50 to-secondary/30 border-2 border-border p-12 rounded-2xl"
        >
          <h3 className="text-2xl text-foreground mb-8 text-center">
            Capacidades Empresariales Incluidas
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-start gap-3"
              >
                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shrink-0 mt-0.5">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span className="text-foreground leading-relaxed">{feature}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}