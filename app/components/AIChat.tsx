"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  MessageCircle,
  X,
  Send,
  Sparkles,
  Shield,
  CheckCircle,
} from "lucide-react";
import { Card } from "@/app/components/ui/card";

interface Message {
  text: string;
  sender: "user" | "ai";
  isDetailed?: boolean;
}

export function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      text: "Hola, ¿en qué puedo ayudarte hoy?",
      sender: "ai",
    },
  ]);
  const [inputValue, setInputValue] = useState("");

  const getAIResponse = (userMessage: string): Message => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Check if message is about investments or finances
    if (lowerMessage.includes("inversión") || lowerMessage.includes("invertir") || 
        lowerMessage.includes("finanzas") || lowerMessage.includes("dinero") ||
        lowerMessage.includes("ahorro") || lowerMessage.includes("capital")) {
      return {
        text: "",
        sender: "ai",
        isDetailed: true,
      };
    }
    
    return {
      text: "Gracias por tu mensaje. El sector financiero de Grupo BGSC se encarga de ofrecer soluciones que aseguran finanzas digitales, inversiones y generación de ingresos en línea, con herramientas para optimizar recursos de forma efectiva y transparente.",
      sender: "ai",
    };
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const newMessages = [...messages, { text: inputValue, sender: "user" as const }];
    setMessages(newMessages);
    const userMsg = inputValue;
    setInputValue("");

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = getAIResponse(userMsg);
      setMessages([...newMessages, aiResponse]);
      
      // Add follow-up question after a delay
      if (!aiResponse.isDetailed) {
        setTimeout(() => {
          setMessages((prev) => [
            ...prev,
            {
              text: "¿Quisieras conocer el proceso de cómo invertir o que invirtamos en ti?",
              sender: "ai",
            },
          ]);
        }, 1200);
      }
    }, 800);
  };

  const DetailedResponse = () => (
    <div className="space-y-2.5">
      <p className="text-xs font-semibold text-primary">
        Pasos para realizar una inversión:
      </p>
      
      <div className="space-y-2">
        {[
          { step: 1, text: "Análisis de perfil y objetivos" },
          { step: 2, text: "Recomendación personalizada" },
          { step: 3, text: "Verificación de identidad (KYC)" },
          { step: 4, text: "Apertura de cuenta digital" },
          { step: 5, text: "Monitoreo en tiempo real" },
        ].map((item) => (
          <div key={item.step} className="flex gap-1.5 items-start">
            <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
              <span className="text-[10px] font-semibold text-primary">{item.step}</span>
            </div>
            <p className="text-xs text-foreground leading-snug">{item.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-2.5 p-2 bg-muted/30 rounded-md border border-primary/20">
        <div className="flex items-center gap-1.5 mb-1.5">
          <Shield className="w-3.5 h-3.5 text-primary shrink-0" />
          <p className="text-[10px] font-semibold text-primary">Proceso Seguro</p>
        </div>
        <p className="text-[10px] text-muted-foreground mb-1.5 leading-snug">
          No estás solo. Respaldado por:
        </p>
        <div className="space-y-0.5">
          {[
            "ISO 27001 y SOC 2",
            "Regulaciones financieras",
            "Auditorías continuas",
            "Transparencia total",
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-1.5">
              <CheckCircle className="w-2.5 h-2.5 text-primary" />
              <span className="text-[10px] text-foreground">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-primary text-white rounded-full shadow-2xl hover:shadow-primary/50 hover:scale-110 transition-all z-50 flex items-center justify-center"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <div className="relative">
            <MessageCircle className="w-6 h-6" />
            <Sparkles className="w-3 h-3 text-white absolute -top-1 -right-1" />
          </div>
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-28 right-8 w-[320px] max-w-[calc(100vw-4rem)] z-40"
          >
            <Card className="bg-white border border-border/50 shadow-2xl rounded-2xl overflow-hidden">
              {/* Header */}
              <div className="bg-linear-to-r from-primary to-primary/90 p-2.5 text-white">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold">Asesor IA</h3>
                    <p className="text-[10px] text-white/80">Grupo BGSC</p>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="h-64 overflow-y-auto p-2.5 space-y-2 bg-linear-to-b from-muted/5 to-white">
                {messages.map((message, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {message.isDetailed ? (
                      <div className="w-full bg-white/80 backdrop-blur-sm border border-border/30 p-2.5 rounded-xl shadow-sm">
                        <DetailedResponse />
                      </div>
                    ) : (
                      <div
                        className={`max-w-[85%] px-3 py-2 rounded-2xl shadow-sm ${
                          message.sender === "user"
                            ? "bg-primary text-white"
                            : "bg-white border border-border/30 text-foreground"
                        }`}
                      >
                        <p className="text-xs leading-relaxed">{message.text}</p>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Input */}
              <div className="p-2.5 bg-white border-t border-border/30">
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    placeholder="Escribe aquí..."
                    className="flex-1 px-3 py-1.5 border border-border/40 rounded-full focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-xs transition-all"
                  />
                  <button
                    onClick={handleSendMessage}
                    className="w-8 h-8 bg-primary text-white rounded-full hover:bg-primary/90 transition-all flex items-center justify-center shadow-sm hover:shadow-md"
                    aria-label="Enviar mensaje"
                    title="Enviar mensaje"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}