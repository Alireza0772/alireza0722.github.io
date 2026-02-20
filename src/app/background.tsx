'use client'
import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const COLS = 40
const ROWS = 40
const COUNT = COLS * ROWS
const SEP = 1.8

function useBasePositions() {
    return useMemo(() => {
        const base = new Float32Array(COUNT * 3)
        for (let i = 0; i < COUNT; i++) {
            const col = i % COLS
            const row = Math.floor(i / COLS)
            base[i * 3] = (col - COLS / 2) * SEP
            base[i * 3 + 1] = 0
            base[i * 3 + 2] = (row - ROWS / 2) * SEP
        }
        return base
    }, [])
}

function FloatingGrid() {
    const meshRef = useRef<THREE.Points>(null)
    const base = useBasePositions()

    const positions = useMemo(() => new Float32Array(base), [base])

    useEffect(() => {
        if (!meshRef.current) return
        const geo = meshRef.current.geometry
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    }, [positions])

    useFrame(({ clock }) => {
        if (!meshRef.current) return
        const t = clock.getElapsedTime() * 0.4
        const posAttr = meshRef.current.geometry.attributes.position as THREE.BufferAttribute
        const arr = posAttr.array as Float32Array
        for (let i = 0; i < COUNT; i++) {
            const bx = base[i * 3]
            const bz = base[i * 3 + 2]
            arr[i * 3 + 1] = Math.sin(bx * 0.3 + t) * Math.cos(bz * 0.3 + t * 0.7) * 1.2
        }
        posAttr.needsUpdate = true
    })

    return (
        <points ref={meshRef} rotation={[-0.65, 0, 0]} position={[0, 2, 0]}>
            <bufferGeometry />
            <pointsMaterial
                size={0.035}
                color="#ffffff"
                transparent
                opacity={0.18}
                sizeAttenuation
                depthWrite={false}
            />
        </points>
    )
}

function Lines() {
    const lineRef = useRef<THREE.LineSegments>(null)
    const base = useBasePositions()

    const [positions, indices] = useMemo(() => {
        const pos = new Float32Array(base)
        const idx: number[] = []
        for (let row = 0; row < ROWS; row++) {
            for (let col = 0; col < COLS; col++) {
                const i = row * COLS + col
                if (col < COLS - 1) idx.push(i, i + 1)
                if (row < ROWS - 1) idx.push(i, i + COLS)
            }
        }
        return [pos, new Uint16Array(idx)]
    }, [base])

    useEffect(() => {
        if (!lineRef.current) return
        const geo = lineRef.current.geometry
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
        geo.setIndex(new THREE.BufferAttribute(indices, 1))
    }, [positions, indices])

    useFrame(({ clock }) => {
        if (!lineRef.current) return
        const t = clock.getElapsedTime() * 0.4
        const posAttr = lineRef.current.geometry.attributes.position as THREE.BufferAttribute
        const arr = posAttr.array as Float32Array
        for (let i = 0; i < COUNT; i++) {
            const bx = base[i * 3]
            const bz = base[i * 3 + 2]
            arr[i * 3] = bx
            arr[i * 3 + 1] = Math.sin(bx * 0.3 + t) * Math.cos(bz * 0.3 + t * 0.7) * 1.2
            arr[i * 3 + 2] = bz
        }
        posAttr.needsUpdate = true
    })

    return (
        <lineSegments ref={lineRef} rotation={[-0.65, 0, 0]} position={[0, 2, 0]}>
            <bufferGeometry />
            <lineBasicMaterial
                color="#ffffff"
                transparent
                opacity={0.04}
                depthWrite={false}
            />
        </lineSegments>
    )
}

export default function Background() {
    return (
        <div className="fixed inset-0 z-0">
            <Canvas
                camera={{ position: [0, 12, 22], fov: 50 }}
                dpr={[1, 1.5]}
                gl={{ antialias: true, alpha: true }}
                style={{ background: '#0f0f0f' }}
            >
                <FloatingGrid />
                <Lines />
            </Canvas>
            <div className="absolute inset-0 pointer-events-none" style={{
                background: 'radial-gradient(ellipse at 50% 40%, transparent 30%, #0f0f0f 75%)',
            }} />
        </div>
    )
}
