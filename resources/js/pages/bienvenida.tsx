// resources/js/Pages/bienvenida.tsx
import React from 'react';
import { cn } from '@/lib/utils';

// Definimos una "Interface" para decir qué datos recibe el componente

interface BienvenidaProps{
    nombre: string;
    color?: "red" | "blue";
    destacado? : boolean;
    tamano : "small" | "medium" | "large";
}

export default function Bienvenida({ nombre, color, destacado=false, tamano }: BienvenidaProps) {
    return (
        <div className="p-6">
            <h1 className={cn("font-bold",
                color === "red" && "text-red-500",
                color === "blue" && "text-blue-500",
                color == null && "text-black",
                destacado && "bg-amber-300 p-1 inline-block",
                tamano == "small" && "text-sm" || tamano == "medium" && "text-xl" || tamano == "large" && "text-3xl"
            )}>Bienvenido, {nombre}.</h1>
        </div>
    );
}