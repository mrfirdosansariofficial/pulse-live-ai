import {
  Canvas,
  useFrame,
  useThree,
} from "@react-three/fiber";
import type {
  ReactElement,
} from "react";
import {
  useMemo,
  useRef,
} from "react";
import type {
  Group,
  Mesh,
} from "three";
import {
  AdditiveBlending,
  BackSide,
  DoubleSide,
  ShaderMaterial,
} from "three";

/* ============================================================================
 * TYPES
 * ========================================================================== */

type PlanetRing = {
  inner: number;
  outer: number;
  color: string;
  opacity: number;
};

type PlanetDefinition = {
  name: string;
  distance: number;
  orbitSpeed: number;
  rotationSpeed: number;
  size: number;
  color: string;
  emissive: string;
  tilt: number;
  depth: number;
  ring?: PlanetRing;
};

type EnergyParticleDefinition = {
  radius: number;
  speed: number;
  offset: number;
  size: number;
  color: string;
};

/* ============================================================================
 * CONSTANTS
 * ========================================================================== */

const PLANETS: readonly PlanetDefinition[] = [
  {
    name: "Mercury",
    distance: 0.78,
    orbitSpeed: 1.32,
    rotationSpeed: 1.8,
    size: 0.075,
    color: "#a6a19a",
    emissive: "#292622",
    tilt: 0.04,
    depth: 0,
  },
  {
    name: "Venus",
    distance: 1.04,
    orbitSpeed: 1.05,
    rotationSpeed: 0.8,
    size: 0.105,
    color: "#d49a5e",
    emissive: "#402615",
    tilt: -0.04,
    depth: 0,
  },
  {
    name: "Earth",
    distance: 1.34,
    orbitSpeed: 0.84,
    rotationSpeed: 0.65,
    size: 0.33,
    color: "#286fc7",
    emissive: "#061a46",
    tilt: 0.16,
    depth: 0.36,
  },
  {
    name: "Mars",
    distance: 1.62,
    orbitSpeed: 0.68,
    rotationSpeed: 1.25,
    size: 0.105,
    color: "#b95b42",
    emissive: "#3e160e",
    tilt: 0.1,
    depth: 0,
  },
  {
    name: "Jupiter",
    distance: 1.98,
    orbitSpeed: 0.48,
    rotationSpeed: 1.45,
    size: 0.24,
    color: "#c79d76",
    emissive: "#33251b",
    tilt: 0.03,
    depth: -0.03,
  },
  {
    name: "Saturn",
    distance: 2.38,
    orbitSpeed: 0.35,
    rotationSpeed: 1.2,
    size: 0.205,
    color: "#d2b27d",
    emissive: "#40301d",
    tilt: 0.14,
    depth: 0,
    ring: {
      inner: 0.25,
      outer: 0.51,
      color: "#dfc79c",
      opacity: 0.9,
    },
  },
  {
    name: "Uranus",
    distance: 2.72,
    orbitSpeed: 0.28,
    rotationSpeed: 0.95,
    size: 0.13,
    color: "#7bc5d0",
    emissive: "#14383d",
    tilt: 0.23,
    depth: 0,
    ring: {
      inner: 0.15,
      outer: 0.23,
      color: "#9fd8dc",
      opacity: 0.3,
    },
  },
  {
    name: "Neptune",
    distance: 3.04,
    orbitSpeed: 0.22,
    rotationSpeed: 1.05,
    size: 0.125,
    color: "#416ed5",
    emissive: "#0e1d51",
    tilt: 0.1,
    depth: 0,
  },
];

const ENERGY_PARTICLES: readonly EnergyParticleDefinition[] = [
  {
    radius: 0.86,
    speed: 1.55,
    offset: 0,
    size: 0.017,
    color: "#aa8cff",
  },
  {
    radius: 1.08,
    speed: -1.15,
    offset: 1.2,
    size: 0.014,
    color: "#708fff",
  },
  {
    radius: 1.32,
    speed: 0.9,
    offset: 2.2,
    size: 0.015,
    color: "#d1a0ff",
  },
  {
    radius: 1.56,
    speed: -0.72,
    offset: 3.1,
    size: 0.013,
    color: "#718fff",
  },
  {
    radius: 1.84,
    speed: 0.58,
    offset: 4.2,
    size: 0.012,
    color: "#a987ff",
  },
  {
    radius: 2.12,
    speed: -0.44,
    offset: 5.1,
    size: 0.011,
    color: "#7895ff",
  },
  {
    radius: 2.4,
    speed: 0.34,
    offset: 1.8,
    size: 0.01,
    color: "#b08bff",
  },
  {
    radius: 2.7,
    speed: -0.27,
    offset: 4,
    size: 0.009,
    color: "#7999ff",
  },
  {
    radius: 2.96,
    speed: 0.22,
    offset: 2.7,
    size: 0.008,
    color: "#b18dff",
  },
];

/* ============================================================================
 * STAR FIELD
 *
 * Optimized:
 * - 5600 -> 3000 points
 * - one static BufferGeometry
 * - one shared PointsMaterial
 * - no per-frame updates
 * ========================================================================== */

function DeepStarField(): ReactElement {
  const positions = useMemo(() => {
    const count = 3000;
    const result = new Float32Array(count * 3);

    for (let index = 0; index < count; index += 1) {
      const radius = 7 + Math.random() * 15;
      const theta = Math.random() * Math.PI * 2;
      const y = Math.random() * 2 - 1;
      const horizontal = Math.sqrt(
        Math.max(0, 1 - y * y),
      );

      const offset = index * 3;

      result[offset] =
        radius *
        horizontal *
        Math.cos(theta);

      result[offset + 1] =
        radius * y;

      result[offset + 2] =
        radius *
        horizontal *
        Math.sin(theta);
    }

    return result;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#ffffff"
        size={0.014}
        transparent
        opacity={0.78}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* ============================================================================
 * ATMOSPHERIC PARTICLE FIELD
 *
 * Replacement for Drei Sparkles.
 * This avoids importing the Sparkles abstraction while retaining
 * the same ambient particle impression.
 * ========================================================================== */

function AmbientParticles(): ReactElement {
  const positions = useMemo(() => {
    const count = 420;
    const result = new Float32Array(count * 3);

    for (let index = 0; index < count; index += 1) {
      const offset = index * 3;

      result[offset] =
        (Math.random() - 0.5) * 12;

      result[offset + 1] =
        (Math.random() - 0.5) * 8;

      result[offset + 2] =
        (Math.random() - 0.5) * 10;
    }

    return result;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#b8b0ff"
        size={0.018}
        transparent
        opacity={0.42}
        sizeAttenuation
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
}

/* ============================================================================
 * ORBIT
 *
 * Optimized from 320 radial segments to 128.
 * ========================================================================== */

function OrbitPath({
  radius,
  opacity,
  rotation,
  phase,
}: {
  radius: number;
  opacity: number;
  rotation: [number, number, number];
  phase: number;
}): ReactElement {
  const ring = useRef<Mesh>(null);

  useFrame(({ clock }, delta) => {
    const current = ring.current;

    if (!current) {
      return;
    }

    current.rotation.z += delta * 0.012;

    const material =
      current.material as {
        opacity: number;
      };

    material.opacity =
      opacity *
      (
        0.9 +
        Math.sin(
          clock.getElapsedTime() * 1.3 +
          phase,
        ) *
          0.1
      );
  });

  return (
    <mesh
      ref={ring}
      rotation={rotation}
    >
      <torusGeometry
        args={[
          radius,
          0.0048,
          6,
          128,
        ]}
      />

      <meshBasicMaterial
        color="#6f63d9"
        transparent
        opacity={opacity}
        blending={AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

/* ============================================================================
 * ENERGY RING
 * ========================================================================== */

function EnergyRing({
  radius,
  speed,
  opacity,
}: {
  radius: number;
  speed: number;
  opacity: number;
}): ReactElement {
  const ring = useRef<Mesh>(null);

  useFrame(({ clock }, delta) => {
    const current = ring.current;

    if (!current) {
      return;
    }

    current.rotation.z += delta * speed;

    const material =
      current.material as {
        opacity: number;
      };

    material.opacity =
      opacity *
      (
        0.72 +
        Math.sin(
          clock.getElapsedTime() * 3.1,
        ) *
          0.2
      );
  });

  return (
    <mesh
      ref={ring}
      rotation={[
        Math.PI / 2,
        0,
        0,
      ]}
    >
      <torusGeometry
        args={[
          radius,
          0.008,
          6,
          128,
        ]}
      />

      <meshBasicMaterial
        color="#876bff"
        transparent
        opacity={opacity}
        blending={AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

/* ============================================================================
 * ASTEROID BELT
 *
 * Optimized:
 * - 2300 -> 1100 particles
 * - same visual distribution
 * ========================================================================== */

function AsteroidBelt(): ReactElement {
  const group = useRef<Group>(null);

  const positions = useMemo(() => {
    const count = 1100;
    const result = new Float32Array(count * 3);

    for (let index = 0; index < count; index += 1) {
      const angle =
        Math.random() *
        Math.PI *
        2;

      const radius =
        1.74 +
        Math.random() * 0.3;

      const thickness =
        (Math.random() - 0.5) *
        0.13;

      const offset = index * 3;

      result[offset] =
        Math.cos(angle) *
        radius;

      result[offset + 1] =
        thickness;

      result[offset + 2] =
        Math.sin(angle) *
        radius;
    }

    return result;
  }, []);

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y +=
        delta * 0.045;
    }
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>

        <pointsMaterial
          color="#cbbba3"
          size={0.009}
          transparent
          opacity={0.8}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

/* ============================================================================
 * ENERGY PARTICLE
 * ========================================================================== */

function EnergyParticle({
  radius,
  speed,
  offset,
  size,
  color,
}: EnergyParticleDefinition): ReactElement {
  const particle =
    useRef<Mesh>(null);

  useFrame(({ clock }) => {
    const current =
      particle.current;

    if (!current) {
      return;
    }

    const time =
      clock.getElapsedTime();

    const angle =
      time * speed + offset;

    current.position.set(
      Math.cos(angle) * radius,
      Math.sin(
        angle * 1.7 + offset,
      ) * 0.055,
      Math.sin(angle) * radius,
    );

    const pulse =
      1 +
      Math.sin(
        time * 7 + offset,
      ) *
        0.35;

    current.scale.setScalar(
      pulse,
    );
  });

  return (
    <mesh ref={particle}>
      <sphereGeometry
        args={[
          size,
          6,
          6,
        ]}
      />

      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.95}
        blending={AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

function EnergyField(): ReactElement {
  return (
    <group>
      {ENERGY_PARTICLES.map(
        (particle, index) => (
          <EnergyParticle
            key={`energy-${index}`}
            {...particle}
          />
        ),
      )}
    </group>
  );
}

/* ============================================================================
 * SUN
 *
 * Shader is intentionally retained.
 * This is the primary visual feature of the scene.
 * ========================================================================== */

function Sun(): ReactElement {
  const sun = useRef<Mesh>(null);
  const halo = useRef<Mesh>(null);
  const outerHalo =
    useRef<Mesh>(null);

  const material = useMemo(
    () =>
      new ShaderMaterial({
        uniforms: {
          time: {
            value: 0,
          },
        },

        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vPosition;

          void main() {
            vNormal = normalize(
              normalMatrix * normal
            );

            vPosition = position;

            gl_Position =
              projectionMatrix *
              modelViewMatrix *
              vec4(position, 1.0);
          }
        `,

        fragmentShader: `
          uniform float time;

          varying vec3 vNormal;
          varying vec3 vPosition;

          float hash(vec3 p) {
            p = fract(
              p * 0.3183099 +
              vec3(
                0.13,
                0.27,
                0.41
              )
            );

            p *= 17.0;

            return fract(
              p.x *
              p.y *
              p.z *
              (
                p.x +
                p.y +
                p.z
              )
            );
          }

          float noise(vec3 p) {
            vec3 i = floor(p);
            vec3 f = fract(p);

            f =
              f *
              f *
              (
                3.0 -
                2.0 * f
              );

            float a = hash(i);

            float b = hash(
              i + vec3(1.0, 0.0, 0.0)
            );

            float c = hash(
              i + vec3(0.0, 1.0, 0.0)
            );

            float d = hash(
              i + vec3(1.0, 1.0, 0.0)
            );

            return mix(
              mix(a, b, f.x),
              mix(c, d, f.x),
              f.y
            );
          }

          float fbm(vec3 p) {
            float value = 0.0;
            float amplitude = 0.5;

            value += noise(p) * amplitude;

            p *= 2.03;
            amplitude *= 0.5;

            value += noise(p) * amplitude;

            p *= 2.01;
            amplitude *= 0.5;

            value += noise(p) * amplitude;

            p *= 2.02;
            amplitude *= 0.5;

            value += noise(p) * amplitude;

            return value;
          }

          void main() {
            float largeNoise =
              fbm(
                vPosition * 4.2 +
                vec3(
                  time * 0.10,
                  time * 0.035,
                  -time * 0.08
                )
              );

            float mediumNoise =
              fbm(
                vPosition * 9.0 -
                vec3(
                  time * 0.22,
                  -time * 0.14,
                  time * 0.18
                )
              );

            float fineNoise =
              noise(
                vPosition * 23.0 +
                vec3(
                  time * 0.42,
                  time * 0.18,
                  -time * 0.32
                )
              );

            float plasma =
              largeNoise * 0.46 +
              mediumNoise * 0.38 +
              fineNoise * 0.16;

            float hot =
              smoothstep(
                0.28,
                0.76,
                plasma
              );

            float superHot =
              smoothstep(
                0.68,
                0.94,
                plasma
              );

            float darkRegion =
              smoothstep(
                0.18,
                0.40,
                plasma
              );

            vec3 deepRed =
              vec3(
                0.20,
                0.004,
                0.001
              );

            vec3 red =
              vec3(
                0.72,
                0.018,
                0.001
              );

            vec3 orange =
              vec3(
                1.0,
                0.16,
                0.004
              );

            vec3 amber =
              vec3(
                1.0,
                0.48,
                0.015
              );

            vec3 gold =
              vec3(
                1.0,
                0.78,
                0.10
              );

            vec3 whiteHot =
              vec3(
                1.0,
                0.95,
                0.55
              );

            vec3 color =
              mix(
                deepRed,
                red,
                darkRegion
              );

            color =
              mix(
                color,
                orange,
                hot
              );

            color =
              mix(
                color,
                amber,
                smoothstep(
                  0.52,
                  0.78,
                  plasma
                )
              );

            color =
              mix(
                color,
                gold,
                superHot
              );

            color =
              mix(
                color,
                whiteHot,
                smoothstep(
                  0.86,
                  1.0,
                  plasma
                ) * 0.48
              );

            float facing =
              max(
                dot(
                  normalize(vNormal),
                  vec3(
                    0.0,
                    0.0,
                    1.0
                  )
                ),
                0.0
              );

            float rim =
              pow(
                1.0 - facing,
                2.7
              );

            color +=
              vec3(
                1.0,
                0.38,
                0.035
              ) *
              rim *
              0.48;

            color *=
              1.05 +
              superHot * 0.48;

            gl_FragColor =
              vec4(
                color,
                1.0
              );
          }
        `,
      }),
    [],
  );

  useFrame(
    ({ clock }, delta) => {
      const time =
        clock.getElapsedTime();

      material.uniforms.time.value =
        time;

      if (sun.current) {
        sun.current.rotation.y +=
          delta * 0.17;

        sun.current.rotation.x +=
          delta * 0.012;

        const pulse =
          1 +
          Math.sin(
            time * 1.55,
          ) *
            0.018;

        sun.current.scale.setScalar(
          0.59 * pulse,
        );
      }

      if (halo.current) {
        const pulse =
          1 +
          Math.sin(
            time * 1.25,
          ) *
            0.055;

        halo.current.scale.setScalar(
          0.91 * pulse,
        );

        halo.current.rotation.z -=
          delta * 0.055;
      }

      if (outerHalo.current) {
        const pulse =
          1 +
          Math.sin(
            time * 0.82,
          ) *
            0.035;

        outerHalo.current.scale.setScalar(
          1.16 * pulse,
        );

        outerHalo.current.rotation.z +=
          delta * 0.022;
      }
    },
  );

  return (
    <group>
      <mesh
        ref={sun}
        scale={0.59}
      >
        <sphereGeometry
          args={[
            0.7,
            64,
            64,
          ]}
        />

        <primitive
          object={material}
          attach="material"
        />
      </mesh>

      <mesh
        ref={halo}
        scale={0.91}
      >
        <sphereGeometry
          args={[
            0.7,
            40,
            40,
          ]}
        />

        <meshBasicMaterial
          color="#ff5b18"
          transparent
          opacity={0.20}
          side={BackSide}
          blending={AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh
        ref={outerHalo}
        scale={1.16}
      >
        <sphereGeometry
          args={[
            0.7,
            32,
            32,
          ]}
        />

        <meshBasicMaterial
          color="#ff4215"
          transparent
          opacity={0.045}
          side={BackSide}
          blending={AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <pointLight
        color="#ff9b45"
        intensity={8}
        distance={8}
        decay={2}
      />

      <pointLight
        color="#ff4a1e"
        intensity={2.5}
        distance={5}
        decay={2}
      />
    </group>
  );
}

/* ============================================================================
 * EARTH
 *
 * Custom shader retained.
 * Geometry reduced from 96x96 -> 64x64.
 * ========================================================================== */

function Earth({
  size,
}: {
  size: number;
}): ReactElement {
  const earth = useRef<Mesh>(null);

  const material = useMemo(
    () =>
      new ShaderMaterial({
        uniforms: {
          time: {
            value: 0,
          },
        },

        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vPosition;

          void main() {
            vNormal = normalize(
              normalMatrix * normal
            );

            vPosition = position;

            gl_Position =
              projectionMatrix *
              modelViewMatrix *
              vec4(position, 1.0);
          }
        `,

        fragmentShader: `
          uniform float time;

          varying vec3 vNormal;
          varying vec3 vPosition;

          float hash(vec3 p) {
            p = fract(p * 0.1031);

            p += dot(
              p,
              p.yzx + 33.33
            );

            return fract(
              (p.x + p.y) * p.z
            );
          }

          float noise(vec3 p) {
            vec3 i = floor(p);
            vec3 f = fract(p);

            f =
              f *
              f *
              (
                3.0 -
                2.0 * f
              );

            float n000 =
              hash(i);

            float n100 =
              hash(
                i +
                vec3(
                  1.0,
                  0.0,
                  0.0
                )
              );

            float n010 =
              hash(
                i +
                vec3(
                  0.0,
                  1.0,
                  0.0
                )
              );

            float n110 =
              hash(
                i +
                vec3(
                  1.0,
                  1.0,
                  0.0
                )
              );

            float n001 =
              hash(
                i +
                vec3(
                  0.0,
                  0.0,
                  1.0
                )
              );

            float n101 =
              hash(
                i +
                vec3(
                  1.0,
                  0.0,
                  1.0
                )
              );

            float n011 =
              hash(
                i +
                vec3(
                  0.0,
                  1.0,
                  1.0
                )
              );

            float n111 =
              hash(
                i +
                vec3(
                  1.0,
                  1.0,
                  1.0
                )
              );

            float x00 =
              mix(
                n000,
                n100,
                f.x
              );

            float x10 =
              mix(
                n010,
                n110,
                f.x
              );

            float x01 =
              mix(
                n001,
                n101,
                f.x
              );

            float x11 =
              mix(
                n011,
                n111,
                f.x
              );

            return mix(
              mix(
                x00,
                x10,
                f.y
              ),
              mix(
                x01,
                x11,
                f.y
              ),
              f.z
            );
          }

          float fbm(vec3 p) {
            float value = 0.0;
            float amplitude = 0.5;

            for (
              int i = 0;
              i < 4;
              i++
            ) {
              value +=
                noise(p) *
                amplitude;

              p *= 2.02;
              amplitude *= 0.5;
            }

            return value;
          }

          void main() {
            vec3 n =
              normalize(vPosition);

            float longitude =
              atan(n.z, n.x);

            float latitude =
              asin(
                clamp(
                  n.y,
                  -1.0,
                  1.0
                )
              );

            vec3 terrainPoint =
              vec3(
                longitude * 2.5,
                latitude * 3.0,
                longitude * 1.4
              );

            float terrain =
              fbm(
                terrainPoint +
                vec3(
                  time * 0.008,
                  0.0,
                  0.0
                )
              );

            float detail =
              fbm(
                terrainPoint * 2.7
              );

            float landMask =
              smoothstep(
                0.49,
                0.62,
                terrain +
                detail * 0.12
              );

            float polar =
              smoothstep(
                0.74,
                0.92,
                abs(n.y)
              );

            vec3 oceanDeep =
              vec3(
                0.004,
                0.025,
                0.10
              );

            vec3 ocean =
              vec3(
                0.008,
                0.12,
                0.38
              );

            vec3 oceanBright =
              vec3(
                0.035,
                0.28,
                0.62
              );

            vec3 landDark =
              vec3(
                0.075,
                0.15,
                0.055
              );

            vec3 land =
              vec3(
                0.25,
                0.38,
                0.13
              );

            vec3 landBright =
              vec3(
                0.58,
                0.54,
                0.28
              );

            vec3 color =
              mix(
                oceanDeep,
                ocean,
                smoothstep(
                  0.25,
                  0.75,
                  terrain
                )
              );

            color =
              mix(
                color,
                oceanBright,
                smoothstep(
                  0.68,
                  0.92,
                  terrain
                ) *
                (1.0 - landMask)
              );

            color =
              mix(
                color,
                landDark,
                landMask
              );

            color =
              mix(
                color,
                land,
                smoothstep(
                  0.58,
                  0.78,
                  terrain
                ) *
                landMask
              );

            color =
              mix(
                color,
                landBright,
                smoothstep(
                  0.76,
                  0.95,
                  detail
                ) *
                landMask *
                0.35
              );

            color =
              mix(
                color,
                vec3(
                  0.84,
                  0.91,
                  0.96
                ),
                polar * 0.65
              );

            float cloudNoise =
              fbm(
                vec3(
                  longitude * 4.0,
                  latitude * 7.0 +
                  sin(
                    longitude * 3.0
                  ) * 0.4,
                  longitude * 1.5
                ) +
                vec3(
                  time * 0.018,
                  time * 0.005,
                  0.0
                )
              );

            float cloud =
              smoothstep(
                0.58,
                0.73,
                cloudNoise
              );

            float cloudBand =
              smoothstep(
                0.05,
                0.18,
                abs(
                  sin(
                    latitude * 8.0 +
                    cloudNoise * 2.0
                  )
                )
              );

            cloud *=
              0.55 +
              cloudBand * 0.45;

            color =
              mix(
                color,
                vec3(
                  0.92,
                  0.96,
                  1.0
                ),
                cloud * 0.62
              );

            vec3 lightDirection =
              normalize(
                vec3(
                  -0.8,
                  0.45,
                  1.0
                )
              );

            float diffuse =
              max(
                dot(
                  vNormal,
                  lightDirection
                ),
                0.0
              );

            diffuse =
              0.18 +
              diffuse * 0.95;

            color *= diffuse;

            float night =
              1.0 -
              smoothstep(
                0.05,
                0.42,
                diffuse
              );

            color +=
              vec3(
                0.004,
                0.025,
                0.07
              ) *
              night;

            float rim =
              pow(
                1.0 -
                max(
                  dot(
                    vNormal,
                    vec3(
                      0.0,
                      0.0,
                      1.0
                    )
                  ),
                  0.0
                ),
                3.2
              );

            color +=
              vec3(
                0.10,
                0.48,
                1.0
              ) *
              rim *
              0.62;

            vec3 halfVector =
              normalize(
                lightDirection +
                vec3(
                  0.0,
                  0.0,
                  1.0
                )
              );

            float specular =
              pow(
                max(
                  dot(
                    vNormal,
                    halfVector
                  ),
                  0.0
                ),
                48.0
              );

            color +=
              vec3(
                0.35,
                0.65,
                1.0
              ) *
              specular *
              0.16 *
              (1.0 - landMask);

            gl_FragColor =
              vec4(
                color,
                1.0
              );
          }
        `,

        side: DoubleSide,
      }),
    [],
  );

  useFrame(
    ({ clock }, delta) => {
      material.uniforms.time.value =
        clock.getElapsedTime();

      if (earth.current) {
        earth.current.rotation.y +=
          delta * 0.085;
      }
    },
  );

  return (
    <group>
      <mesh ref={earth}>
        <sphereGeometry
          args={[
            size,
            64,
            64,
          ]}
        />

        <primitive
          object={material}
          attach="material"
        />
      </mesh>

      <mesh scale={1.075}>
        <sphereGeometry
          args={[
            size,
            40,
            40,
          ]}
        />

        <meshBasicMaterial
          color="#4b9dff"
          transparent
          opacity={0.19}
          side={BackSide}
          blending={AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh scale={1.13}>
        <sphereGeometry
          args={[
            size,
            32,
            32,
          ]}
        />

        <meshBasicMaterial
          color="#438fff"
          transparent
          opacity={0.035}
          side={BackSide}
          blending={AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

/* ============================================================================
 * PLANET
 * ========================================================================== */

function Planet({
  planet,
}: {
  planet: PlanetDefinition;
}): ReactElement {
  const orbit = useRef<Group>(null);
  const body = useRef<Mesh>(null);

  useFrame(
    ({ clock }, delta) => {
      const time =
        clock.getElapsedTime();

      if (orbit.current) {
        const angle =
          time *
          planet.orbitSpeed;

        orbit.current.position.set(
          Math.cos(angle) *
            planet.distance,

          Math.sin(
            angle * 0.72 +
            planet.tilt,
          ) * 0.08,

          Math.sin(angle) *
              planet.distance +
            planet.depth,
        );
      }

      if (
        body.current &&
        planet.name !== "Earth"
      ) {
        body.current.rotation.y +=
          delta *
          planet.rotationSpeed;
      }
    },
  );

  if (planet.name === "Earth") {
    return (
      <group ref={orbit}>
        <Earth
          size={planet.size}
        />
      </group>
    );
  }

  return (
    <group ref={orbit}>
      <mesh ref={body}>
        <sphereGeometry
          args={[
            planet.size,
            40,
            40,
          ]}
        />

        <meshStandardMaterial
          color={planet.color}
          roughness={0.8}
          metalness={0.02}
          emissive={
            planet.emissive
          }
          emissiveIntensity={0.12}
        />
      </mesh>

      {planet.name ===
        "Jupiter" && (
        <mesh scale={1.015}>
          <sphereGeometry
            args={[
              planet.size,
              32,
              32,
            ]}
          />

          <meshBasicMaterial
            color="#e6bb8e"
            transparent
            opacity={0.055}
            blending={
              AdditiveBlending
            }
            depthWrite={false}
          />
        </mesh>
      )}

      {planet.ring && (
        <group
          rotation={[
            planet.name ===
            "Saturn"
              ? 0.5
              : 0.82,
            0,
            planet.name ===
            "Saturn"
              ? 0.14
              : -0.2,
          ]}
        >
          <mesh>
            <ringGeometry
              args={[
                planet.ring.inner,
                planet.ring.outer,
                96,
              ]}
            />

            <meshBasicMaterial
              color={
                planet.ring.color
              }
              transparent
              opacity={
                planet.ring.opacity
              }
              side={DoubleSide}
              blending={
                AdditiveBlending
              }
              depthWrite={false}
            />
          </mesh>

          {planet.name ===
            "Saturn" && (
            <>
              <mesh>
                <ringGeometry
                  args={[
                    0.285,
                    0.325,
                    96,
                  ]}
                />

                <meshBasicMaterial
                  color="#fff0cf"
                  transparent
                  opacity={0.35}
                  side={DoubleSide}
                  blending={
                    AdditiveBlending
                  }
                  depthWrite={false}
                />
              </mesh>

              <mesh>
                <ringGeometry
                  args={[
                    0.37,
                    0.405,
                    96,
                  ]}
                />

                <meshBasicMaterial
                  color="#b99b72"
                  transparent
                  opacity={0.24}
                  side={DoubleSide}
                  blending={
                    AdditiveBlending
                  }
                  depthWrite={false}
                />
              </mesh>
            </>
          )}
        </group>
      )}
    </group>
  );
}

/* ============================================================================
 * BACKGROUND PLANETS
 * ========================================================================== */

function BackgroundPlanets(): ReactElement {
  return (
    <group>
      <mesh
        position={[
          -3.0,
          1.35,
          -4.6,
        ]}
        scale={0.2}
      >
        <sphereGeometry
          args={[
            1,
            20,
            20,
          ]}
        />

        <meshStandardMaterial
          color="#253fb0"
          emissive="#0a174e"
          emissiveIntensity={0.3}
        />
      </mesh>

      <mesh
        position={[
          3.4,
          1.25,
          -4.5,
        ]}
        scale={0.16}
      >
        <sphereGeometry
          args={[
            1,
            18,
            18,
          ]}
        />

        <meshStandardMaterial
          color="#a3624d"
          emissive="#25100b"
        />
      </mesh>

      <mesh
        position={[
          3.65,
          -1.3,
          -4.4,
        ]}
        scale={0.11}
      >
        <sphereGeometry
          args={[
            1,
            16,
            16,
          ]}
        />

        <meshStandardMaterial
          color="#4c69c3"
        />
      </mesh>
    </group>
  );
}

/* ============================================================================
 * SOLAR SYSTEM
 * ========================================================================== */

function SolarSystem(): ReactElement {
  return (
    <group
      position={[
        2.50,
        -0.08,
        -0.1,
      ]}
      rotation={[
        0.62,
        -0.42,
        -0.18,
      ]}
      scale={1.3}
    >
      <Sun />

      {PLANETS.map(
        (planet, index) => (
          <OrbitPath
            key={`orbit-${planet.name}`}
            radius={
              planet.distance
            }
            opacity={
              0.18 -
              index * 0.012
            }
            phase={
              index * 0.47
            }
            rotation={[
              Math.PI / 2,
              0,
              index % 2 === 0
                ? 0.008
                : -0.008,
            ]}
          />
        ),
      )}

      <EnergyRing
        radius={0.92}
        speed={0.14}
        opacity={0.5}
      />

      <EnergyRing
        radius={1.35}
        speed={-0.11}
        opacity={0.42}
      />

      <EnergyRing
        radius={1.75}
        speed={0.08}
        opacity={0.35}
      />

      <EnergyRing
        radius={2.18}
        speed={-0.06}
        opacity={0.29}
      />

      <EnergyRing
        radius={2.65}
        speed={0.045}
        opacity={0.22}
      />

      <AsteroidBelt />

      <EnergyField />

      {PLANETS.map(
        (planet) => (
          <Planet
            key={planet.name}
            planet={planet}
          />
        ),
      )}
    </group>
  );
}

/* ============================================================================
 * SPACE SCENE
 * ========================================================================== */

function SpaceScene(): ReactElement {
  const cameraRig =
    useRef<Group>(null);

  const { camera } =
    useThree();

  useFrame(({ clock }) => {
    const time =
      clock.getElapsedTime();

    camera.position.x =
      -0.08 +
      Math.sin(
        time * 0.025,
      ) *
        0.025;

    camera.position.y =
      0.15 +
      Math.cos(
        time * 0.022,
      ) *
        0.018;

    camera.position.z =
      4.72 +
      Math.sin(
        time * 0.018,
      ) *
        0.02;

    camera.lookAt(
      1.42,
      -0.04,
      0,
    );

    if (cameraRig.current) {
      cameraRig.current.rotation.z =
        Math.sin(
          time * 0.022,
        ) *
        0.005;
    }
  });

  return (
    <group ref={cameraRig}>
      <ambientLight
        intensity={0.09}
        color="#7385ff"
      />

      <directionalLight
        position={[
          -2,
          3,
          5,
        ]}
        intensity={0.28}
        color="#8296ff"
      />

      <DeepStarField />

      <AmbientParticles />

      <BackgroundPlanets />

      <SolarSystem />
    </group>
  );
}

/* ============================================================================
 * THREE SCENE
 * ========================================================================== */

function ThreeDScene(): ReactElement {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        pointerEvents: "none",
        borderRadius: "inherit",
        background:
          "radial-gradient(circle at 72% 46%, #101735 0%, #05091a 38%, #01030a 72%, #000208 100%)",
      }}
    >
      <Canvas
        dpr={[1, 1.25]}
        camera={{
          position: [
            -0.08,
            0.15,
            4.72,
          ],
          fov: 43,
          near: 0.1,
          far: 100,
        }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference:
            "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(
            "#01030a",
            1,
          );
        }}
      >
        <SpaceScene />
      </Canvas>

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg, rgba(1,4,13,0.99) 0%, rgba(1,4,13,0.97) 24%, rgba(1,4,13,0.9) 37%, rgba(1,4,13,0.6) 48%, rgba(1,4,13,0.18) 64%, rgba(1,4,13,0.02) 78%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          width: "70%",
          height: "125%",
          right: "-10%",
          top: "-12%",
          background:
            "radial-gradient(circle at 48% 50%, rgba(104,76,255,0.13), rgba(52,55,135,0.035) 43%, transparent 68%)",
          filter: "blur(16px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, transparent 68%, rgba(0,2,8,0.3) 100%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}

export default ThreeDScene;