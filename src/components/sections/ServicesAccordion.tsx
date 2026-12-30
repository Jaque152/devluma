'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'
import { FaDesktop, FaServer, FaChartLine } from 'react-icons/fa'
import { HiArrowUpRight } from 'react-icons/hi2'

interface ServicesAccordionProps {
  fullWidth?: boolean
}

export default function ServicesAccordion({ fullWidth = false }: ServicesAccordionProps) {
  const { t } = useLanguage()
  const [activeIndex, setActiveIndex] = useState(0)

  const services = [
    {
      key: 'card1',
      number: '01',
      title: t.home.services.card1,
      icon: <FaServer className="w-4 h-4" />,
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop',
      link: '/soluciones-digitales/mantenimiento-de-sistemas-ti',
    },
    {
      key: 'card2',
      number: '02',
      title: t.home.services.card2,
      icon: <FaDesktop className="w-4 h-4" />,
      image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600&h=400&fit=crop',
      link: '/soluciones-digitales/mantenimiento-de-equipos-de-computo',
    },
    {
      key: 'card3',
      number: '03',
      title: t.home.services.card3,
      icon: <FaChartLine className="w-4 h-4" />,
      image: 'https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?w=600&h=400&fit=crop',
      link: '/soluciones-digitales/consultoria-tecnologica',
    },
  ]

  return (
    <div className={`border-y border-luma-line divide-y divide-luma-line bg-luma-white ${fullWidth ? 'w-full' : ''}`}>
      {services.map((service, index) => {
        const isActive = activeIndex === index
        return (
          <Link
            key={service.key}
            href={service.link}
            onMouseEnter={() => setActiveIndex(index)}
            className={`group grid md:grid-cols-12 gap-6 items-center px-6 py-7 transition-colors duration-300 ${
              isActive ? 'bg-luma-paper' : 'bg-luma-white'
            }`}
          >
            <div className="md:col-span-1 font-display text-2xl font-medium text-luma-coral">
              {service.number}
            </div>
            <div className="md:col-span-5">
              <h3 className="font-display text-2xl font-semibold text-luma-ink group-hover:text-luma-coral transition-colors">
                {service.title}
              </h3>
              {isActive && (
                <p className="text-sm text-luma-stone mt-2 animate-fade-in-up">
                  {t.home.services.description.substring(0, 95)}...
                </p>
              )}
            </div>
            <div className="md:col-span-4">
              <div className={`overflow-hidden transition-all duration-500 ${isActive ? 'h-32 opacity-100' : 'h-16 opacity-60'}`}>
                <Image
                  src={service.image}
                  alt={service.title}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-2 flex md:justify-end">
              <span className="w-11 h-11 rounded-full border border-luma-ink flex items-center justify-center text-luma-ink group-hover:bg-luma-coral group-hover:border-luma-coral group-hover:text-white transition-all duration-300">
                <HiArrowUpRight className="w-5 h-5" />
              </span>
            </div>
          </Link>
        )
      })}
    </div>
  )
}