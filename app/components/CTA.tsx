"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Building2, Phone } from "lucide-react";

import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";

export function CTA() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Usuario conectado con email:", email);
    setEmail("");
  };

  return (
    <section className="py-32 bg-linear-to-br from-foreground via-gray-900 to-foreground text-white relative overflow-hidden">
      {/* Fondo grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-size-[24px_24px]" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl mb-6">
            Conectemos su Empresa
          </h2>

          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Déjenos su correo y un especialista se pondrá en contacto con usted.
          </p>

          {/* FORMULARIO REAL */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto mb-16"
          >
            <Input
              type="email"
              placeholder="Correo corporativo"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Button type="submit" className="bg-primary text-white">
              Conectar
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>

          {/* Opciones extra */}
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="bg-white/5 border border-white/10 p-8 rounded-lg">
              <Building2 className="w-8 h-8 text-primary mb-4 mx-auto" />
              <h3 className="text-xl mb-2">Demo Personalizada</h3>
              <Button className="w-full mt-4">Agendar Demo</Button>
            </div>

            <div className="bg-white/5 border border-white/10 p-8 rounded-lg">
              <Phone className="w-8 h-8 text-primary mb-4 mx-auto" />
              <h3 className="text-xl mb-2">Hablar con un Experto</h3>
              <Button className="w-full mt-4" variant="outline">
                Contactar
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}