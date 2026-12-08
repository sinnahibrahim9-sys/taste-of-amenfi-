'use client'

import dynamic from 'next/dynamic'

export const ChainBackdrop = dynamic(() => import('./chain-scene'), { ssr: false })
export const HeroPlate = dynamic(() => import('./plate-scene'), { ssr: false })
