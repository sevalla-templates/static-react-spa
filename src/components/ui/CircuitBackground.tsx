
import React, { useEffect, useRef } from "react";

const CircuitBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size to match window
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Circuit node class
    class Node {
      x: number;
      y: number;
      radius: number;
      connections: Node[];
      pulseOpacity: number;
      pulseDirection: number;
      pulseSpeed: number;

      constructor(x: number, y: number, radius: number) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.connections = [];
        this.pulseOpacity = Math.random() * 0.5;
        this.pulseDirection = Math.random() > 0.5 ? 1 : -1;
        this.pulseSpeed = Math.random() * 0.02 + 0.01;
      }

      update() {
        // Pulse effect
        this.pulseOpacity += this.pulseDirection * this.pulseSpeed;
        if (this.pulseOpacity > 0.8) {
          this.pulseDirection = -1;
        } else if (this.pulseOpacity < 0.2) {
          this.pulseDirection = 1;
        }
      }

      draw(ctx: CanvasRenderingContext2D) {
        // Draw node
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(94, 164, 255, ${this.pulseOpacity})`;
        ctx.fill();

        // Draw connections
        this.connections.forEach(node => {
          ctx.beginPath();
          ctx.moveTo(this.x, this.y);
          ctx.lineTo(node.x, node.y);
          ctx.strokeStyle = `rgba(94, 164, 255, ${this.pulseOpacity * 0.5})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        });
      }
    }

    // Create nodes
    const nodeCount = Math.floor(canvas.width * canvas.height / 25000);
    const nodes: Node[] = [];
    
    for (let i = 0; i < nodeCount; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const radius = Math.random() * 3 + 1;
      nodes.push(new Node(x, y, radius));
    }

    // Create connections
    nodes.forEach(node => {
      const connectionCount = Math.floor(Math.random() * 2) + 1;
      const possibleConnections = [...nodes];
      
      for (let i = 0; i < connectionCount; i++) {
        const randomIndex = Math.floor(Math.random() * possibleConnections.length);
        const target = possibleConnections[randomIndex];
        
        if (target !== node && !node.connections.includes(target)) {
          const distance = Math.sqrt(Math.pow(node.x - target.x, 2) + Math.pow(node.y - target.y, 2));
          
          if (distance < canvas.width / 8) {
            node.connections.push(target);
          }
        }
        
        possibleConnections.splice(randomIndex, 1);
        if (possibleConnections.length === 0) break;
      }
    });

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      nodes.forEach(node => {
        node.update();
        node.draw(ctx);
      });
      
      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full z-0 opacity-30"
    />
  );
};

export default CircuitBackground;
