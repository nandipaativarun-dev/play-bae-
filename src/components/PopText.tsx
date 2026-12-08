import React from 'react';
import { motion } from 'motion/react';

interface PopTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  stagger?: number;
  delay?: number;
}

export const PopText: React.FC<PopTextProps> = ({
  text,
  className = '',
  as = 'h2',
  stagger = 0.06,
  delay = 0,
}) => {
  const words = text.split(' ');
  const Tag = as;

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline">
        {words.map((word, idx) => (
          <React.Fragment key={`${word}-${idx}`}>
            <motion.span
              className="inline-block will-change-transform"
              initial={{ opacity: 0, y: 28, scale: 0.78, rotate: idx % 2 === 0 ? -4 : 4 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                type: 'spring',
                stiffness: 240,
                damping: 18,
                delay: delay + idx * stagger,
              }}
            >
              {word}
            </motion.span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        ))}
      </span>
    </Tag>
  );
};
