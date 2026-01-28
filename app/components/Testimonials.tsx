"use client";
import { motion } from "motion/react";
import { Card } from "@/app/components/ui/card";
import { Quote, TrendingUp } from "lucide-react";

const caseStudies = [
  {
    company: "Corporación Financiera Global",
    industry: "Servicios Financieros",
    size: "+15,000 empleados",
    challenge: "Seguridad en operaciones financieras digitales",
    solution: "Soluciones que aseguran finanzas digitales, inversiones y generación de ingresos en línea con herramientas para optimizar recursos de forma efectiva y transparente",
    results: [
      { metric: "86%", label: "Reducción tiempo de auditoría" },
      { metric: "$4.2M", label: "Ahorro anual comprobado" },
      { metric: "100%", label: "Cumplimiento regulatorio" },
    ],
    icon: TrendingUp,
  },
];

export function Testimonials() {
  return (
    <section id="casos" className="py-32 bg-linear-to-b from-muted/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-block px-4 py-2 bg-white border-2 border-border rounded-full mb-4">
            <span className="text-sm text-primary uppercase tracking-wide">Casos de Estudio</span>
          </div>
          <h2 className="text-4xl sm:text-5xl mb-6 text-foreground">
            Transformaciones <span className="text-primary">Documentadas</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Resultados auditados en implementaciones enterprise a gran escala
          </p>
        </motion.div>

        <div className="space-y-8">
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-8 lg:p-10 bg-white border-2 border-border hover:border-primary/30 hover:shadow-xl transition-all">
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Left: Company Info */}
                  <div className="lg:col-span-1 border-r-0 lg:border-r-2 border-border pr-0 lg:pr-8">
                    <div className="w-14 h-14 bg-foreground rounded-lg flex items-center justify-center mb-6">
                      <study.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-2xl text-foreground mb-3">{study.company}</h3>
                    <div className="space-y-2 mb-6">
                      <div className="text-sm text-primary uppercase tracking-wide">{study.industry}</div>
                      <div className="text-sm text-muted-foreground">{study.size}</div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="text-xs text-muted-foreground uppercase mb-1">Desafío</div>
                        <div className="text-sm text-foreground">{study.challenge}</div>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground uppercase mb-1">Solución</div>
                        <div className="text-sm text-foreground">{study.solution}</div>
                      </div>
                    </div>
                  </div>

                  {/* Right: Results */}
                  <div className="lg:col-span-2">
                    <div className="flex items-start gap-3 mb-6">
                      <Quote className="w-8 h-8 text-primary shrink-0" />
                      <h4 className="text-xl text-foreground">Resultados Medibles</h4>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-6">
                      {study.results.map((result, idx) => (
                        <div
                          key={idx}
                          className="bg-linear-to-br from-muted/50 to-secondary/30 p-6 rounded-lg border-2 border-border"
                        >
                          <div className="text-4xl text-primary mb-2">{result.metric}</div>
                          <div className="text-sm text-foreground">{result.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground mb-6">
            ¿Desea conocer más soluciones para el sector financiero?
          </p>
          <button className="px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl">
            Ver Sector Financiero →
          </button>
        </motion.div>
      </div>
    </section>
  );
}