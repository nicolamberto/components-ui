'use client'

import React from 'react'
import { motion } from 'framer-motion'

export default function OverlappingTitle({ firstTitle, secondTitle, colorFirstTitle, colorSecondTitle }) {
    return (
        <div className="w-[100%] text-start sm:text-start mx-0 ">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className={`text-[30px] sm:text-[35px] relative text-blue-700 ${colorFirstTitle}`}>
                <p className='font-bold'>TITULO</p>
                <p className={`text-[30px] font-bold sm:text-[45px] absolute top-5 left-0 transform sm:left-0 sm:translate-x-0 text-nowrap ${colorSecondTitle}`}>OVERLAPPING</p>
            </motion.div>
        </div>
    )
}