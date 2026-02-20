'use client'
import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function FloatingGrid() {
    const meshRef = useRef<THREE.Points>(null)
    const count = 1600
    const separation = 1.8

    const [positions, basePositions] = useMemo(() => {
        const cols = 40
        const rows = 40
        const pos = new Float32Array(count * 3)
        const base = new Float32Array(count * 3)
        for (let i = 0; i < count; i++) {
            const col = i % cols
            const row = Math.floor(i / cols)
            const x = (col - cols / 2) * separation
            const z = (row - rows / 2) * separation
            pos[i * 3] = x
            pos[i * 3 + 1] = 0
            pos[i * 3 + 2] = z
            base[i * 3] = x
            base[i * 3 + 1] = 0
            base[i * 3 + 2] = z
        }
        return [pos, base]
    }, [count, separation])

    useFrame(({ clock }) => {
        if (!meshRef.current) return
        const t = clock.getElapsedTime() * 0.4
        const geo = meshRef.current.geometry
        const posAttr = geo.attributes.position as THREE.BufferAttribute
        const arr = posAttr.array as Float32Array

        for (let i = 0; i < count; i++) {
            const bx = basePositions[i * 3]
            const bz = basePositions[i * 3 + 2]
            arr[i * 3 + 1] = Math.sin(bx * 0.3 + t) * Math.cos(bz * 0.3 + t * 0.7) * 1.2
        }
        posAttr.needsUpdate = true
    })

    return (
        <points ref={meshRef} rotation={[-0.65, 0, 0]} position={[0, 2, 0]}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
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
    const cols = 40
    const rows = 40
    const separation = 1.8
    const count = cols * rows

    const basePositions = useMemo(() => {
        const base = new Float32Array(count * 3)
        for (let i = 0; i < count; i++) {
            const col = i % cols
            const row = Math.floor(i / cols)
            base[i * 3] = (col - cols / 2) * separation
            base[i * 3 + 1] = 0
            base[i * 3 + 2] = (row - rows / 2) * separation
        }
        return base
    }, [count, cols, rows, separation])

    const [linePositions, lineIndices] = useMemo(() => {
        // Create line segments for the grid
        const indices: number[] = []
        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                const i = row * cols + col
                if (col < cols - 1) indices.push(i, i + 1)
                if (row < rows - 1) indices.push(i, i + cols)
            }
        }
        const pos = new Float32Array(count * 3)
        return [pos, new Uint16Array(indices)]
    }, [count, cols, rows])

    useFrame(({ clock }) => {
        if (!lineRef.current) return
        const t = clock.getElapsedTime() * 0.4
        const posAttr = lineRef.current.geometry.attributes.position as THREE.BufferAttribute
        const arr = posAttr.array as Float32Array

        for (let i = 0; i < count; i++) {
            const bx = basePositions[i * 3]
            const bz = basePositions[i * 3 + 2]
            arr[i * 3] = bx
            arr[i * 3 + 1] = Math.sin(bx * 0.3 + t) * Math.cos(bz * 0.3 + t * 0.7) * 1.2
            arr[i * 3 + 2] = bz
        }
        posAttr.needsUpdate = true
    })

    return (
        <lineSegments ref={lineRef} rotation={[-0.65, 0, 0]} position={[0, 2, 0]}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={linePositions}
                    itemSize={3}
                />
                <bufferAttribute
                    attach="index"
                    count={lineIndices.length}
                    array={lineIndices}
                    itemSize={1}
                />
            </bufferGeometry>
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
            {/* Gradient overlay for fade at edges */}
            <div className="absolute inset-0 pointer-events-none" style={{
                background: 'radial-gradient(ellipse at 50% 40%, transparent 30%, #0f0f0f 75%)',
            }} />
        </div>
    )
}
