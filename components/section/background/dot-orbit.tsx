"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { useMemo, useRef } from "react"
import * as THREE from "three"

interface DotOrbitProps {
	className?: string
	dotColor?: string
	orbitColor?: string
	speed?: number
	intensity?: number
}

function OrbitScene({
	dotColor,
	orbitColor,
	speed,
	intensity,
}: Required<Pick<DotOrbitProps, "dotColor" | "orbitColor" | "speed" | "intensity">>) {
	const pointsRef = useRef<THREE.Points>(null)
	const ringRef = useRef<THREE.Mesh>(null)

	const pointPositions = useMemo(() => {
		const count = 420
		const positions = new Float32Array(count * 3)

		for (let i = 0; i < count; i += 1) {
			const angle = (i / count) * Math.PI * 2
			const ringIndex = i % 6
			const radius = 0.55 + ringIndex * 0.18 + Math.sin(i * 0.35) * 0.05
			const x = Math.cos(angle) * radius
			const y = Math.sin(angle) * radius
			const z = Math.sin(angle * 3.0) * 0.08

			positions[i * 3] = x
			positions[i * 3 + 1] = y
			positions[i * 3 + 2] = z
		}

		return positions
	}, [])

	useFrame((state) => {
		const t = state.clock.elapsedTime
		const orbitSpeed = speed * 0.3
		if (pointsRef.current) {
			pointsRef.current.rotation.z = t * orbitSpeed
			pointsRef.current.rotation.x = Math.sin(t * orbitSpeed * 0.5) * 0.25
			pointsRef.current.rotation.y = Math.cos(t * orbitSpeed * 0.45) * 0.25
		}
		if (ringRef.current) {
			ringRef.current.rotation.z = -t * orbitSpeed * 0.8
			const material = ringRef.current.material as THREE.MeshBasicMaterial
			material.opacity = 0.1 + Math.abs(Math.sin(t * speed)) * 0.2 * Math.min(intensity, 2)
		}
	})

	return (
		<>
			<points ref={pointsRef}>
				<bufferGeometry>
					<bufferAttribute attach="attributes-position" args={[pointPositions, 3]} />
				</bufferGeometry>
				<pointsMaterial
					color={dotColor}
					size={0.028 * Math.max(0.7, intensity)}
					transparent
					opacity={0.85}
					sizeAttenuation
					depthWrite={false}
				/>
			</points>

			<mesh ref={ringRef}>
				<torusGeometry args={[1.15, 0.01, 16, 128]} />
				<meshBasicMaterial color={orbitColor} transparent opacity={0.2} />
			</mesh>
		</>
	)
}

export function DotOrbit({
	className,
	dotColor = "#333333",
	orbitColor = "#1a1a1a",
	speed = 1,
	intensity = 1,
}: DotOrbitProps) {
	return (
		<div className={className}>
			<Canvas camera={{ position: [0, 0, 3.2], fov: 50 }} dpr={[1, 2]}>
				<OrbitScene dotColor={dotColor} orbitColor={orbitColor} speed={speed} intensity={intensity} />
			</Canvas>
		</div>
	)
}

export default DotOrbit
