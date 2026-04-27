"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { useMemo, useRef } from "react"
import * as THREE from "three"

interface MeshGradientProps {
	className?: string
	colors?: string[]
	speed?: number
	backgroundColor?: string
	wireframe?: boolean | string
}

const vertexShader = `
	uniform float time;
	uniform float speed;
	varying vec2 vUv;

	void main() {
		vUv = uv;
		vec3 pos = position;

		pos.z += sin((pos.x * 2.0 + time * speed) * 1.2) * 0.06;
		pos.z += cos((pos.y * 2.2 - time * speed) * 1.4) * 0.04;

		gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
	}
`

const fragmentShader = `
	uniform float time;
	uniform float speed;
	uniform vec3 color0;
	uniform vec3 color1;
	uniform vec3 color2;
	uniform vec3 color3;
	varying vec2 vUv;

	void main() {
		vec2 uv = vUv;

		float waveA = sin((uv.x + time * speed * 0.12) * 6.283);
		float waveB = cos((uv.y - time * speed * 0.09) * 6.283);
		float waveC = sin(((uv.x + uv.y) + time * speed * 0.06) * 9.425);

		float blendA = smoothstep(-1.0, 1.0, waveA * 0.6 + waveB * 0.4);
		float blendB = smoothstep(-1.0, 1.0, waveC);

		vec3 mixAB = mix(color0, color1, blendA);
		vec3 mixCD = mix(color2, color3, blendB);
		vec3 finalColor = mix(mixAB, mixCD, 0.5 + 0.5 * sin(time * speed * 0.25));

		gl_FragColor = vec4(finalColor, 1.0);
	}
`

function MeshSurface({
	colors,
	speed,
	wireframe,
}: {
	colors: string[]
	speed: number
	wireframe: boolean
}) {
	const materialRef = useRef<THREE.ShaderMaterial>(null)

	const uniforms = useMemo(
		() => ({
			time: { value: 0 },
			speed: { value: speed },
			color0: { value: new THREE.Color(colors[0]) },
			color1: { value: new THREE.Color(colors[1]) },
			color2: { value: new THREE.Color(colors[2]) },
			color3: { value: new THREE.Color(colors[3]) },
		}),
		[colors, speed],
	)

	useFrame((state) => {
		if (materialRef.current) {
			materialRef.current.uniforms.time.value = state.clock.elapsedTime
			materialRef.current.uniforms.speed.value = speed
		}
	})

	return (
		<mesh>
			<planeGeometry args={[10, 10, 128, 128]} />
			<shaderMaterial
				ref={materialRef}
				uniforms={uniforms}
				vertexShader={vertexShader}
				fragmentShader={fragmentShader}
				wireframe={wireframe}
			/>
		</mesh>
	)
}

export function MeshGradient({
	className,
	colors = ["#000000", "#1a1a1a", "#333333", "#ffffff"],
	speed = 1,
	backgroundColor = "#000000",
	wireframe = false,
}: MeshGradientProps) {
	const normalizedColors = [...colors]
	while (normalizedColors.length < 4) {
		normalizedColors.push(normalizedColors[normalizedColors.length - 1] ?? "#000000")
	}

	return (
		<div className={className} style={{ backgroundColor }}>
			<Canvas camera={{ position: [0, 0, 2.5], fov: 50 }} dpr={[1, 2]}>
				<MeshSurface
					colors={normalizedColors.slice(0, 4)}
					speed={speed}
					wireframe={wireframe === true || wireframe === "true"}
				/>
			</Canvas>
		</div>
	)
}

export default MeshGradient
