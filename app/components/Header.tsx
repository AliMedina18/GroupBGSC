"use client";
import { Button } from "@/app/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="shrink-0">
            <h2 className="text-2xl tracking-tight text-primary">
              Grupo <span className="font-semibold">BGSC</span>
            </h2>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#soluciones" className="text-foreground hover:text-primary transition-colors">
              Soluciones
            </a>
            <a href="#beneficios" className="text-foreground hover:text-primary transition-colors">
              Beneficios
            </a>
            <a href="#resultados" className="text-foreground hover:text-primary transition-colors">
              Resultados
            </a>
            <a href="#casos" className="text-foreground hover:text-primary transition-colors">
              Casos de Éxito
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" className="text-foreground hover:text-primary">
              Iniciar Sesión
            </Button>
            <Button className="bg-primary hover:bg-primary/90 text-white">
              Comenzar Ahora
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-border">
            <a
              href="#soluciones"
              className="block py-2 text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Soluciones
            </a>
            <a
              href="#beneficios"
              className="block py-2 text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Beneficios
            </a>
            <a
              href="#resultados"
              className="block py-2 text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Resultados
            </a>
            <a
              href="#casos"
              className="block py-2 text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Casos de Éxito
            </a>
            <div className="pt-4 space-y-3">
              <Button variant="outline" className="w-full">
                Iniciar Sesión
              </Button>
              <Button className="w-full bg-primary hover:bg-primary/90 text-white">
                Comenzar Ahora
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
