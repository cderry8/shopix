"use client";

import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { IconClose } from "@/components/icons/icons";

export function AdminNotification({ 
  type = "success", 
  title, 
  message, 
  onClose,
  autoHide = true,
  duration = 5000
}) {
  const bgColor = type === "success" ? "bg-emerald-500/10 border-emerald-500/20" : 
                   type === "error" ? "bg-red-500/10 border-red-500/20" : 
                   "bg-blue-500/10 border-blue-500/20";
  
  const textColor = type === "success" ? "text-emerald-400" : 
                    type === "error" ? "text-red-400" : 
                    "text-blue-400";
  
  const iconColor = type === "success" ? "bg-emerald-500" : 
                    type === "error" ? "bg-red-500" : 
                    "bg-blue-500";

  // Auto-hide functionality
  useEffect(() => {
    if (autoHide && onClose) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [autoHide, duration, onClose]);

  return (
    <div className="fixed left-4 top-4 z-50 animate-in slide-in-from-left fade-in duration-300">
      <div className={`relative p-4 rounded-lg border ${bgColor} min-w-80 max-w-md shadow-lg backdrop-blur-sm`}>
        {/* Status indicator */}
        <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-lg">
          <div className={`h-full w-full ${iconColor} rounded-l-lg`}></div>
        </div>

        <div className="flex items-start gap-4 pl-3">
          {/* Icon */}
          <div className={`w-8 h-8 rounded-full ${iconColor} flex items-center justify-center shrink-0`}>
            {type === "success" && (
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            )}
            {type === "error" && (
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
            {type === "info" && (
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {title && (
              <div className={`font-semibold text-sm mb-1 ${textColor}`}>
                {title}
              </div>
            )}
            {message && (
              <div className="text-sm text-zinc-300 leading-relaxed">
                {message}
              </div>
            )}
          </div>
          
          {/* Close button */}
          {onClose && (
            <Button
              size="sm"
              variant="ghost"
              onClick={onClose}
              className="h-6 w-6 p-0 text-zinc-400 hover:text-white hover:bg-white/10 rounded-full"
            >
              <IconClose className="h-3 w-3" />
            </Button>
          )}
        </div>

        {/* Progress bar for auto-hide */}
        {autoHide && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-zinc-700 rounded-b-lg overflow-hidden">
            <div 
              className={`h-full ${iconColor} animate-out fade-out duration-[5000ms] ease-linear`}
              style={{
                animation: `shrink ${duration}ms linear forwards`
              }}
            ></div>
          </div>
        )}
      </div>

      {/* Add animation styles */}
      <style jsx>{`
        @keyframes shrink {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </div>
  );
}
