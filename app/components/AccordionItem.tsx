'use client';
import { useState } from 'react';

// 1. Define prop types
type AccordionItemProps = {
  title: string;
  content: string;
};

// 2. Add the type to the props
export default function AccordionItem({ title, content }: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`accordionItem ${isOpen ? 'open' : ''}`}>
      <div className="accordionHeader" onClick={() => setIsOpen(!isOpen)}>
        <h2>{title}</h2>
        <span className="icon">{isOpen ? '▲' : '▼'}</span>
      </div>
      {isOpen && (
        <div 
          className="accordionContent"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      )}
    </div>
  );
}
