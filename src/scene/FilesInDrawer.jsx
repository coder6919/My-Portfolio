// FilesInDrawer.jsx
// Physical project files inside the open Projects drawer. Each project is a
// real 3D box with an on-face name label. Hover lifts and tilts a file,
// clicking selects it (the file rises, moves forward, scales up) and opens
// the project detail overlay. All per-frame motion is lerped inside
// useFrame; hover/click/entry never touch React state.
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useInteraction } from "../interactions/InteractionContext";
import { hoverHandlers } from "../interactions/hoverLabel";
import { projectsData } from "../data/portfolioData";
import { PALETTE as P } from "./textures/palette";
import { projectLabelTexture } from "./textures/textTextures";
import { PixelBox } from "./textures/PixelBox";

const lerp = (a, b, t) => a + (b - a) * t;
const easeOutCubic = (u) => 1 - Math.pow(1 - u, 3);

const TINTS = [P.rustLight, P.navyLight, P.sageLight, P.tealLight, P.plum, P.mustardLight];

// Six files in a 2-col x 3-row grid, staggered per index. Coordinates are
// drawer-local (the drawer group slides by the existing open/close animation).
const SPECS = projectsData.map((p, i) => {
    const row = Math.floor(i / 2);
    const col = i % 2;
    const base = [
        -0.30 + col * 0.62,
        -0.20 + row * 0.11,
        0.50 + row * 0.08 + col * 0.04,
    ];
    return {
        id: p.id,
        project: p,
        base,
        tilt: [0, 0.06, -0.06][row],
    };
});

const FILE_MATERIALS = TINTS.map((color) => new THREE.MeshStandardMaterial({ color, roughness: 0.75 }));
const FILE_SIZE = [0.60, 0.16, 0.30];

function FilesInDrawer() {
    const { activePanel, activeCategory, openProjectDetail, projectDetailOpen } = useInteraction();
    const open = activePanel === "drawer" && activeCategory === "Projects";
    const groups = useRef([]);
    const wasOpen = useRef(false);
    const anims = useRef(
        SPECS.map((_, i) => ({
            hover: false,
            selected: false,
            entering: true,
            enterT: 0,
            enterDelay: i * 0.09,
        }))
    );

    // Leaving a detail view: deselect its file.
    useEffect(() => {
        if (!projectDetailOpen) {
            anims.current.forEach((a) => {
                a.selected = false;
            });
        }
    }, [projectDetailOpen]);

    useFrame((_, delta) => {
        const dt = Math.min(delta, 0.05);
        const justOpened = open && !wasOpen.current;
        wasOpen.current = open;

        anims.current.forEach((a, i) => {
            const g = groups.current[i];
            if (!g) return;
            const s = SPECS[i];
            g.visible = open;
            if (!open) {
                a.entering = false;
                a.selected = false;
                a.hover = false;
                return;
            }
            if (justOpened) {
                // Spawn at the final base pose, then scale-in with zero movement.
                g.position.copy(s.base);
                g.scale.set(0, 0, 0);
                a.entering = true;
                a.enterT = 0;
                a.selected = false;
                a.hover = false;
            }

            // Targets: base pose, with hover (lift + forward) or selection
            // (prominent: scale up, rise, slide forward).
            let tx = s.base[0], ty = s.base[1], tz = s.base[2], ts = 1;
            if (a.selected) { ty += 0.10; tz += 0.14; ts = 1.15; }
            else if (a.hover) { ty += 0.08; tz += 0.05; ts = 1.02; }

            if (a.entering) {
                a.enterT += dt;
                const u = Math.min(1, Math.max(0, (a.enterT - a.enterDelay) / 0.30));
                const e = easeOutCubic(u);
                // Stay at the final pose the whole time — no drop, no drift.
                g.position.copy(s.base);
                g.scale.set(lerp(0, 1, e), lerp(0, 1, e), lerp(0, 1, e));
                if (u >= 1) a.entering = false;
                return;
            }

            const k = 1 - Math.exp(-dt * 9);
            g.position.x = lerp(g.position.x, tx, k);
            g.position.y = lerp(g.position.y, ty, k);
            g.position.z = lerp(g.position.z, tz, k);
            g.scale.x = lerp(g.scale.x, ts, k);
            g.scale.y = lerp(g.scale.y, ts, k);
            g.scale.z = lerp(g.scale.z, ts, k);
            const tilt = a.hover ? s.tilt * 1.4 : s.tilt;
            g.rotation.y = lerp(g.rotation.y, tilt, k);
            g.rotation.x = lerp(g.rotation.x, tilt * 0.6, k);
        });
    });

    const hoverHandlersByFile = useMemo(
        () => SPECS.map((s) => hoverHandlers(s.project.title, "Open project")),
        []
    );

    const handlePointerOver = (idx) => (e) => {
        if (!open) return;
        anims.current[idx].hover = true;
        hoverHandlersByFile[idx].onPointerOver?.(e);
    };
    const handlePointerOut = (idx) => (e) => {
        anims.current[idx].hover = false;
        hoverHandlersByFile[idx].onPointerOut?.(e);
    };
    const handleClick = (idx) => (e) => {
        if (!open) return; // only clickable while the drawer is open
        e.stopPropagation(); // don't toggle the drawer behind
        const a = anims.current[idx];
        a.selected = true;
        a.entering = false;
        openProjectDetail(SPECS[idx].project);
    };

    return (
        <>
            {SPECS.map((s, i) => (
                <group
                    key={s.id}
                    ref={(g) => {
                        groups.current[i] = g;
                    }}
                    position={s.base}
                    scale={[1, 1, 1]}
                    onClick={handleClick(i)}
                    onPointerOver={handlePointerOver(i)}
                    onPointerOut={handlePointerOut(i)}
                >
                    {/* Physical file: colored box with depth. */}
                    <PixelBox size={FILE_SIZE} material={FILE_MATERIALS[i]} />

                    {/* Name label, placed just above the file's top face. */}
                    <mesh position={[0, s.base[1] + 0.05, s.base[2] + 0.16]}>
                        <planeGeometry args={[0.52, 0.18]} />
                        <meshBasicMaterial map={projectLabelTexture(s.project.title, s.id)} />
                    </mesh>
                </group>
            ))}
        </>
    );
}

export default FilesInDrawer;
