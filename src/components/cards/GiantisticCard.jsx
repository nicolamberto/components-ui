'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

const MotionImage = motion(Image);

/**
 * Componente principal
 * @param {Object} props
 * @param {Array}  props.items - [{ title, subtitle, href, image, accentColor, textOnImage, priority }]
 * @param {string} props.className
 * @param {React.ComponentType} props.LinkAs - (opcional) un Link custom, ej: TransitionLink
 */
export default function Categories({ items = [], className = '', LinkAs }) {
  return (
    <div className={`text-black w-full overflow-hidden flex flex-col md:flex-row justify-center items-center gap-4 md:gap-5 ${className}`}>
      {items.map((item, idx) => (
        <CategoryCard
          key={idx}
          {...item}
          containerClass="w-full h-[55vh] md:h-[88vh] md:w-[50%] relative overflow-hidden rounded-[23px] md:rounded-[30px]"
          LinkAs={LinkAs}
        />
      ))}
    </div>
  );
}

function CategoryCard({
  title = 'Categoría',
  subtitle = 'tecnología para',
  href,
  image,
  accentColor,
  textOnImage = true,
  priority = false,
  containerClass = '',
  LinkAs
}) {
  const [isHover, setIsHover] = useState(false);

  // Color de texto por defecto según haya imagen o placeholder
  const fallbackTextColor = image ? (textOnImage ? '#ffffff' : '#112737') : '#112737';
  const color = accentColor ?? fallbackTextColor;

  const CardBody = (
    <>
      {/* Imagen o placeholder */}
      {image ? (
        <MotionImage
          whileHover={{ scale: 1.05, filter: 'brightness(1.1)' }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          src={image}
          alt={title}
          className="object-cover py-3 md:py-0 px-2 md:px-0 rounded-[23px] md:rounded-[30px]"
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      ) : (
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 200, damping: 18 }}
          className="absolute inset-0 rounded-[23px] md:rounded-[30px] bg-neutral-200"
        />
      )}

      {/* Texto superpuesto */}
      <div
        className="absolute pointer-events-none inset-0 flex flex-col items-center justify-center text-center font-bold leading-14"
        style={{ color }}
      >
        <p className="text-[26px] md:text-[30px]">{subtitle}</p>
        <motion.div className="relative">
          <p className="text-[72px] md:text-[90px] font-micbold">{title}</p>
          <motion.div
            animate={isHover ? { width: '100%' } : { width: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute left-0 -bottom-5 h-[7px] rounded-full"
            style={{ backgroundColor: color, originX: 0 }}
          />
        </motion.div>
      </div>
    </>
  );

  const Wrapper = ({ children }) => {
    if (href) {
      const L = LinkAs || Link;
      return <L href={href}>{children}</L>;
    }
    return <div>{children}</div>;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={containerClass}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    >
      <Wrapper>{CardBody}</Wrapper>
    </motion.div>
  );
}
