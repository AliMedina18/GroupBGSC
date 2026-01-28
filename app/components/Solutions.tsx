"use client";

import { motion } from "motion/react";
import {
  Globe,
  Zap,
  Shield,
  TrendingUp,
  Users,
  Rocket,
  Database,
  Settings,
} from "lucide-react";
import { Card } from "@/app/components/ui/card";

const solutions = [
  {
    icon: Database,
    title: "Plataforma de Datos",
    description: "Centralización y análisis de datos empresariales con inteligencia artificial y machine learning integrados.",
  },
  {
    icon: Zap,
    title: "Automatización de Procesos",
    description: "Optimización de flujos de trabajo mediante RPA y automatización inteligente para reducir costos operativos.",
  },
  {
    icon: TrendingUp,
    title: "Business Intelligence",
    description: "Dashboards ejecutivos y reportería avanzada para visualización de métricas críticas del negocio.",
  },
  {
    icon: Shield,
    title: "Ciberseguridad Empresarial",
    description: "Protección multicapa con monitoreo continuo, detección de amenazas y respuesta automática.",
  },
  {
    icon: Settings,
    title: "Gestión de Operaciones",
    description: "ERP y CRM integrados para administración completa de recursos, clientes y proyectos empresariales.",
  },
  {
    icon: Globe,
    title: "Infraestructura Cloud",
    description: "Arquitectura en la nube con alta disponibilidad, disaster recovery y escalamiento automático.",
  },
];

export function Solutions() {
  return (
    <section id="soluciones" className="py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-block px-4 py-2 bg-white border-2 border-border rounded-full mb-4">
            <span className="text-sm text-primary uppercase tracking-wide">Portfolio de Soluciones</span>
          </div>
          <h2 className="text-4xl sm:text-5xl mb-6 text-foreground">
            Suite Completa de <span className="text-primary">Tecnología Empresarial</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Herramientas profesionales diseñadas para optimizar cada aspecto de su operación corporativa
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-8 h-full bg-white border-2 border-border hover:border-primary/50 hover:shadow-lg transition-all">
                <div className="w-14 h-14 bg-foreground rounded-lg flex items-center justify-center mb-6">
                  <solution.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl mb-3 text-foreground">{solution.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{solution.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}