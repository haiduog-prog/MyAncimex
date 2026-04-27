"use client";

import { MessageCircle, Phone, Mail } from "lucide-react";
import { motion } from "framer-motion";

export function ContactButtons() {
  const contactItems = [
    {
      icon: <Mail className="h-6 w-6" />,
      color: "bg-[#0084FF]",
      href: "mailto:ancvnsp@gmail.com",
      label: "Messenger",
    },
    {
      icon: (
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/9/91/Icon_of_Zalo.svg" 
          alt="Zalo" 
          className="h-8 w-8"
        />
      ),
      color: "bg-white",
      href: "https://zalo.me/0985871001",
      label: "Zalo",
    },
    {
      icon: <Phone className="h-6 w-6" />,
      color: "bg-red-600",
      href: "tel:0982729292",
      label: "Hotline",
      pulse: true,
    },
  ];

  return (
    <div className="fixed bottom-8 right-6 z-[100] flex flex-col gap-4">
      {contactItems.map((item, index) => (
        <motion.a
          key={index}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className={`relative group flex items-center justify-center w-14 h-14 rounded-full text-white shadow-2xl transition-all duration-300 ${item.color}`}
        >
          {item.pulse && (
            <span className="absolute inset-0 rounded-full bg-red-600 animate-ping opacity-25"></span>
          )}
          {item.icon}
          
          {/* Tooltip */}
          <span className="absolute right-full mr-4 px-3 py-1.5 bg-foreground text-background text-sm font-medium rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 whitespace-nowrap shadow-xl">
            {item.label}
          </span>
        </motion.a>
      ))}
    </div>
  );
}
