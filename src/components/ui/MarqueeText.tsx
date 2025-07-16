
import React, { useEffect, useRef } from "react";

interface MarqueeTextProps {
  text: string;
  speed?: number;
  className?: string;
}

const MarqueeText: React.FC<MarqueeTextProps> = ({ 
  text, 
  speed = 50, 
  className = "" 
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const content = contentRef.current;
    
    if (!container || !content) return;
    
    // Clone the content to create a seamless loop
    const clone = content.cloneNode(true) as HTMLDivElement;
    container.appendChild(clone);
    
    let position = 0;
    const scroll = () => {
      position -= 0.5;
      
      // Reset position when first element is out of view
      if (position <= -content.offsetWidth) {
        position = 0;
      }
      
      container.style.transform = `translateX(${position}px)`;
      requestAnimationFrame(scroll);
    };
    
    const animation = requestAnimationFrame(scroll);
    
    return () => cancelAnimationFrame(animation);
  }, [speed]);

  return (
    <div className={`overflow-hidden ${className}`}>
      <div ref={containerRef} className="inline-flex whitespace-nowrap">
        <div ref={contentRef} className="inline-block">
          {text}
        </div>
      </div>
    </div>
  );
};

export default MarqueeText;
