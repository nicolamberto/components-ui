'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link';

export default function ButtonSideFill({ text, url }) {

    const [isHovering, setIsHovering] = useState(false);

    return (
        <div className=''>
            <motion.button
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                whileHover={{ scale: 1.01 }}
                transition={{
                    delay: isHovering ? 0 : 0.1,
                    ease: "easeIn",
                    whileHover:{ type: "spring", stiffness: 300, delay: 0}
                }}
                className=" overflow-clip z-00 relative bg-blue-500 rounded-[20px] text-white px-5 py-2 text-[20px] cursor-pointer">
                {/* Fondo animado */}
                <motion.div
                    animate={{
                        scale: isHovering ? 100 : 0,
                    }}
                    transition={{
                        duration: isHovering ? 0.3 : 0.1,
                        ease: "easeIn",
                    }}
                    className="h-2 w-2 bg-blue-800 absolute rounded-full z-0"
                    style={{
                        top: '50%',
                        left: '-10%',
                        transform: 'translate(-50%, -50%)',
                        transformOrigin: 'center',
                    }}
                />
                {/* Texto del botón */}
                <Link href={'#'} className="relative z-10 text-[14px] sm:text-[20px] font-MontExtraBoldItalic">BOTON SIDE FILL</Link>

            </motion.button>
        </div>
    )
}