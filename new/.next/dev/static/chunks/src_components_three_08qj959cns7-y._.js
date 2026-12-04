(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/components/three/Installation.tsx [app-client] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Installation",
    ()=>Installation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/**
 * THE CREATIVE DIMENSION — central installation.
 *
 * Hierarchy (front → back):
 *   1. Chrome core sphere + primary chrome ring ("the brand")
 *   2. Brushed secondary ring, slowly precessing ("the market around it")
 *   3. Orbit track carrying timeline frames ("video / media in motion")
 *   4. Layered glass panels, back-left ("graphic design layers, ad surfaces")
 *   5. Graphite portal frame, back-right ("web / architectural frame")
 *   6. Connected node structure, upper-right ("SEO / strategy network")
 *   7. Suspended metallic fragments (texture + depth cues)
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/RoundedBox.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sceneState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/sceneState.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature(), _s5 = __turbopack_context__.k.signature(), _s6 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const { damp, smoothstep, lerp } = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"];
/* Deterministic PRNG so the composition is identical on every load. */ function rng(seed) {
    let s = seed >>> 0;
    return ()=>{
        s = s * 1664525 + 1013904223 >>> 0;
        return s / 4294967296;
    };
}
function frameGeometry(w, h, t, depth) {
    const s = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Shape"]();
    s.moveTo(-w / 2, -h / 2);
    s.lineTo(w / 2, -h / 2);
    s.lineTo(w / 2, h / 2);
    s.lineTo(-w / 2, h / 2);
    s.closePath();
    const hole = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Path"]();
    hole.moveTo(-w / 2 + t, -h / 2 + t);
    hole.lineTo(-w / 2 + t, h / 2 - t);
    hole.lineTo(w / 2 - t, h / 2 - t);
    hole.lineTo(w / 2 - t, -h / 2 + t);
    hole.closePath();
    s.holes.push(hole);
    const g = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ExtrudeGeometry"](s, {
        depth,
        bevelEnabled: false,
        curveSegments: 1
    });
    g.translate(0, 0, -depth / 2);
    return g;
}
function useMaterials(quality) {
    _s();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useMaterials.useMemo": ()=>{
            const chrome = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
                color: "#ffffff",
                metalness: 1,
                roughness: 0.07
            });
            const mirror = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
                color: "#f2f2f2",
                metalness: 1,
                roughness: 0.015
            });
            const brushed = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
                color: "#c9c9c9",
                metalness: 1,
                roughness: 0.3
            });
            const silver = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
                color: "#d5d5d5",
                metalness: 1,
                roughness: 0.18
            });
            const graphite = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
                color: "#1c1c1c",
                metalness: 0.9,
                roughness: 0.38
            });
            const glass = quality === "high" ? new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhysicalMaterial"]({
                color: "#ffffff",
                metalness: 0,
                roughness: 0.14,
                transmission: 1,
                thickness: 0.4,
                ior: 1.45,
                clearcoat: 1,
                clearcoatRoughness: 0.08,
                specularIntensity: 1,
                envMapIntensity: 1.2
            }) : new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhysicalMaterial"]({
                color: "#ffffff",
                metalness: 0.1,
                roughness: 0.08,
                transparent: true,
                opacity: 0.06,
                clearcoat: 1,
                envMapIntensity: 1.4,
                depthWrite: false
            });
            const veil = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: "#ffffff",
                transparent: true,
                opacity: 0.045,
                side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"],
                depthWrite: false
            });
            const line = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LineBasicMaterial"]({
                color: "#7a7a7a",
                transparent: true,
                opacity: 0.35
            });
            const track = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LineBasicMaterial"]({
                color: "#5a5a5a",
                transparent: true,
                opacity: 0.45
            });
            return {
                chrome,
                mirror,
                brushed,
                silver,
                graphite,
                glass,
                veil,
                line,
                track
            };
        }
    }["useMaterials.useMemo"], [
        quality
    ]);
}
_s(useMaterials, "nwk+m61qLgjDVUp4IGV/072DDN4=");
/* ---------- Timeline frames riding an orbital track ---------- */ const ORBIT = {
    rx: 2.75,
    rz: 2.35
};
function TimelineOrbit({ mats, count }) {
    _s1();
    const group = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const frames = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const geo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "TimelineOrbit.useMemo[geo]": ()=>frameGeometry(0.64, 0.38, 0.016, 0.014)
    }["TimelineOrbit.useMemo[geo]"], []);
    const trackGeo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "TimelineOrbit.useMemo[trackGeo]": ()=>{
            const pts = [];
            for(let i = 0; i <= 160; i++){
                const a = i / 160 * Math.PI * 2;
                pts.push(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](Math.cos(a) * ORBIT.rx, 0, Math.sin(a) * ORBIT.rz));
            }
            return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]().setFromPoints(pts);
        }
    }["TimelineOrbit.useMemo[trackGeo]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "TimelineOrbit.useFrame": (state)=>{
            const t = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sceneState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sceneState"].reduced ? 0 : state.clock.elapsedTime;
            for(let i = 0; i < count; i++){
                const f = frames.current[i];
                if (!f) continue;
                // frames cluster in "clips" with small gaps, like an edit timeline
                const a = i / count * Math.PI * 2 + Math.floor(i / 3) * 0.12 + t * 0.035;
                f.position.set(Math.cos(a) * ORBIT.rx, 0, Math.sin(a) * ORBIT.rz);
                f.rotation.set(0, -a + Math.PI / 2, 0);
            }
        }
    }["TimelineOrbit.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        ref: group,
        rotation: [
            0.3,
            0,
            -0.14
        ],
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("lineLoop", {
                geometry: trackGeo,
                material: mats.track
            }, void 0, false, {
                fileName: "[project]/src/components/three/Installation.tsx",
                lineNumber: 130,
                columnNumber: 7
            }, this),
            Array.from({
                length: count
            }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                    ref: (el)=>{
                        frames.current[i] = el;
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                            geometry: geo,
                            material: mats.silver
                        }, void 0, false, {
                            fileName: "[project]/src/components/three/Installation.tsx",
                            lineNumber: 133,
                            columnNumber: 11
                        }, this),
                        i % 3 === 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                            material: mats.veil,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("planeGeometry", {
                                args: [
                                    0.6,
                                    0.35
                                ]
                            }, void 0, false, {
                                fileName: "[project]/src/components/three/Installation.tsx",
                                lineNumber: 136,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/three/Installation.tsx",
                            lineNumber: 135,
                            columnNumber: 13
                        }, this)
                    ]
                }, i, true, {
                    fileName: "[project]/src/components/three/Installation.tsx",
                    lineNumber: 132,
                    columnNumber: 9
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/three/Installation.tsx",
        lineNumber: 129,
        columnNumber: 5
    }, this);
}
_s1(TimelineOrbit, "UDfxHVBXGgNoQM9h1OEqAwZkf/E=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c = TimelineOrbit;
/* ---------- Layered glass panels ---------- */ function GlassLayers({ mats }) {
    _s2();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "GlassLayers.useFrame": (state)=>{
            if (!ref.current || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sceneState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sceneState"].reduced) return;
            const t = state.clock.elapsedTime;
            ref.current.children.forEach({
                "GlassLayers.useFrame": (c, i)=>{
                    c.position.y = c.userData.y + Math.sin(t * 0.4 + i * 1.3) * 0.04;
                }
            }["GlassLayers.useFrame"]);
        }
    }["GlassLayers.useFrame"]);
    const panels = [
        {
            p: [
                -1.85,
                0.55,
                -1.9
            ],
            s: [
                1.25,
                1.75
            ]
        },
        {
            p: [
                -1.45,
                0.25,
                -1.5
            ],
            s: [
                1.25,
                1.75
            ]
        },
        {
            p: [
                -1.05,
                -0.05,
                -1.1
            ],
            s: [
                1.25,
                1.75
            ]
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        ref: ref,
        rotation: [
            0,
            0.42,
            0
        ],
        children: panels.map((pl, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                args: [
                    pl.s[0],
                    pl.s[1],
                    0.035
                ],
                radius: 0.017,
                smoothness: 3,
                position: pl.p,
                userData: {
                    y: pl.p[1]
                },
                material: mats.glass
            }, i, false, {
                fileName: "[project]/src/components/three/Installation.tsx",
                lineNumber: 164,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/three/Installation.tsx",
        lineNumber: 162,
        columnNumber: 5
    }, this);
}
_s2(GlassLayers, "8QVLrcMdYxPUkj6ry5zpyt6J6X8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c1 = GlassLayers;
/* ---------- Graphite portal (architectural frame) ---------- */ function Portal({ mats }) {
    _s3();
    const geo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Portal.useMemo[geo]": ()=>frameGeometry(2.1, 3.5, 0.07, 0.12)
    }["Portal.useMemo[geo]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        position: [
            1.05,
            0.15,
            -2.3
        ],
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                geometry: geo,
                material: mats.graphite
            }, void 0, false, {
                fileName: "[project]/src/components/three/Installation.tsx",
                lineNumber: 184,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                geometry: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
                    "Portal.useMemo": ()=>frameGeometry(1.86, 3.26, 0.012, 0.02)
                }["Portal.useMemo"], []),
                material: mats.silver,
                position: [
                    0,
                    0,
                    0.08
                ]
            }, void 0, false, {
                fileName: "[project]/src/components/three/Installation.tsx",
                lineNumber: 186,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/three/Installation.tsx",
        lineNumber: 183,
        columnNumber: 5
    }, this);
}
_s3(Portal, "MfffbsYJpaT1EoEAcHV1NYoFYwc=");
_c2 = Portal;
/* ---------- Connected node structure (SEO / strategy) ---------- */ function Network({ mats }) {
    _s4();
    const { points, lineGeo } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Network.useMemo": ()=>{
            const r = rng(7);
            const pts = [];
            for(let i = 0; i < 15; i++){
                pts.push(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](1.7 + r() * 2.0, 0.8 + r() * 1.5, -3.4 + r() * 1.6));
            }
            const segs = [];
            pts.forEach({
                "Network.useMemo": (p, i)=>{
                    const near = pts.map({
                        "Network.useMemo.near": (q, j)=>({
                                j,
                                d: p.distanceTo(q)
                            })
                    }["Network.useMemo.near"]).filter({
                        "Network.useMemo.near": (o)=>o.j !== i
                    }["Network.useMemo.near"]).sort({
                        "Network.useMemo.near": (a, b)=>a.d - b.d
                    }["Network.useMemo.near"]).slice(0, 2);
                    near.forEach({
                        "Network.useMemo": (n)=>segs.push(p, pts[n.j])
                    }["Network.useMemo"]);
                }
            }["Network.useMemo"]);
            return {
                points: pts,
                lineGeo: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]().setFromPoints(segs)
            };
        }
    }["Network.useMemo"], []);
    const sphere = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Network.useMemo[sphere]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SphereGeometry"](1, 16, 12)
    }["Network.useMemo[sphere]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("lineSegments", {
                geometry: lineGeo,
                material: mats.line
            }, void 0, false, {
                fileName: "[project]/src/components/three/Installation.tsx",
                lineNumber: 214,
                columnNumber: 7
            }, this),
            points.map((p, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                    position: p,
                    scale: i % 4 === 0 ? 0.045 : 0.024,
                    geometry: sphere,
                    material: mats.chrome
                }, i, false, {
                    fileName: "[project]/src/components/three/Installation.tsx",
                    lineNumber: 216,
                    columnNumber: 9
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/three/Installation.tsx",
        lineNumber: 213,
        columnNumber: 5
    }, this);
}
_s4(Network, "QOZ+Y/r8VfKECtuC1VE/2ZrTSSk=");
_c3 = Network;
/* ---------- Suspended fragments ---------- */ function Fragments({ mats, count }) {
    _s5();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Fragments.useMemo[data]": ()=>{
            const r = rng(42);
            return Array.from({
                length: count
            }, {
                "Fragments.useMemo[data]": ()=>{
                    const a = r() * Math.PI * 2;
                    const rad = 2.3 + r() * 1.5;
                    return {
                        p: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](Math.cos(a) * rad, (r() - 0.5) * 2.6, Math.sin(a) * rad * 0.8 - 0.4),
                        rot: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Euler"](r() * 6, r() * 6, r() * 6),
                        spin: 0.1 + r() * 0.25,
                        s: 0.035 + r() * 0.06,
                        phase: r() * 10
                    };
                }
            }["Fragments.useMemo[data]"]);
        }
    }["Fragments.useMemo[data]"], [
        count
    ]);
    const m = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Fragments.useMemo[m]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Matrix4"]()
    }["Fragments.useMemo[m]"], []);
    const q = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Fragments.useMemo[q]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Quaternion"]()
    }["Fragments.useMemo[q]"], []);
    const v = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Fragments.useMemo[v]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]()
    }["Fragments.useMemo[v]"], []);
    const sc = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Fragments.useMemo[sc]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]()
    }["Fragments.useMemo[sc]"], []);
    const e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Fragments.useMemo[e]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Euler"]()
    }["Fragments.useMemo[e]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "Fragments.useFrame": (state)=>{
            if (!ref.current) return;
            const t = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sceneState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sceneState"].reduced ? 0 : state.clock.elapsedTime;
            data.forEach({
                "Fragments.useFrame": (d, i)=>{
                    e.set(d.rot.x + t * d.spin, d.rot.y + t * d.spin * 0.7, d.rot.z);
                    q.setFromEuler(e);
                    v.copy(d.p);
                    v.y += Math.sin(t * 0.3 + d.phase) * 0.06;
                    sc.set(d.s, d.s * 1.6, d.s * 0.18);
                    m.compose(v, q, sc);
                    ref.current.setMatrixAt(i, m);
                }
            }["Fragments.useFrame"]);
            ref.current.instanceMatrix.needsUpdate = true;
        }
    }["Fragments.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("instancedMesh", {
        ref: ref,
        args: [
            undefined,
            undefined,
            count
        ],
        material: mats.chrome,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("octahedronGeometry", {
            args: [
                1,
                0
            ]
        }, void 0, false, {
            fileName: "[project]/src/components/three/Installation.tsx",
            lineNumber: 263,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/three/Installation.tsx",
        lineNumber: 262,
        columnNumber: 5
    }, this);
}
_s5(Fragments, "AVW3Cu3QS2z0ls/dYF5FQSV3Dzc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c4 = Fragments;
function Installation({ quality, layout }) {
    _s6();
    const mats = useMaterials(quality);
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const tilt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const ring2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const core = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const hi = quality === "high";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "Installation.useFrame": (state, dt)=>{
            const t = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sceneState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sceneState"].reduced ? 0 : state.clock.elapsedTime;
            const e = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sceneState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sceneState"].intro;
            const s = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sceneState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sceneState"].scroll;
            const ease = 1 - Math.pow(1 - e, 3);
            const r = root.current;
            // emergence: scale up + unwind into its resting angle
            const sc = layout.scale * lerp(0.82, 1, ease);
            r.scale.setScalar(sc);
            r.position.x = layout.pos[0];
            r.position.y = layout.pos[1] + (1 - ease) * -0.35;
            const px = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sceneState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sceneState"].reduced ? 0 : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sceneState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sceneState"].px;
            const py = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sceneState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sceneState"].reduced ? 0 : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sceneState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sceneState"].py;
            r.rotation.y = damp(r.rotation.y, (1 - ease) * -0.9 + px * 0.16, 3, dt);
            r.rotation.x = damp(r.rotation.x, -py * 0.08, 3, dt);
            // primary ring turns to face the camera as the flight begins
            const face = smoothstep(s, 0.05, 0.5);
            tilt.current.rotation.x = lerp(0.32, 0.0, face);
            tilt.current.rotation.y = lerp(-0.62, 0.0, face) - (1 - ease) * 0.4;
            if (ring2.current) {
                ring2.current.rotation.x = 1.2 + Math.sin(t * 0.12) * 0.12;
                ring2.current.rotation.y = t * 0.05 + 0.4;
            }
            if (core.current) core.current.position.y = Math.sin(t * 0.5) * 0.05;
        }
    }["Installation.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        ref: root,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                ref: tilt,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                        material: mats.chrome,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("torusGeometry", {
                            args: [
                                1.55,
                                0.075,
                                hi ? 64 : 32,
                                hi ? 220 : 120
                            ]
                        }, void 0, false, {
                            fileName: "[project]/src/components/three/Installation.tsx",
                            lineNumber: 311,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/Installation.tsx",
                        lineNumber: 310,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                        material: mats.silver,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("torusGeometry", {
                            args: [
                                1.38,
                                0.008,
                                12,
                                hi ? 180 : 96
                            ]
                        }, void 0, false, {
                            fileName: "[project]/src/components/three/Installation.tsx",
                            lineNumber: 315,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/Installation.tsx",
                        lineNumber: 314,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/three/Installation.tsx",
                lineNumber: 308,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                ref: core,
                material: mats.mirror,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("sphereGeometry", {
                    args: [
                        0.62,
                        hi ? 96 : 48,
                        hi ? 64 : 32
                    ]
                }, void 0, false, {
                    fileName: "[project]/src/components/three/Installation.tsx",
                    lineNumber: 321,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/three/Installation.tsx",
                lineNumber: 320,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                ref: ring2,
                material: mats.brushed,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("torusGeometry", {
                    args: [
                        2.02,
                        0.018,
                        12,
                        hi ? 200 : 110
                    ]
                }, void 0, false, {
                    fileName: "[project]/src/components/three/Installation.tsx",
                    lineNumber: 326,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/three/Installation.tsx",
                lineNumber: 325,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TimelineOrbit, {
                mats: mats,
                count: hi ? 15 : 9
            }, void 0, false, {
                fileName: "[project]/src/components/three/Installation.tsx",
                lineNumber: 329,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GlassLayers, {
                mats: mats
            }, void 0, false, {
                fileName: "[project]/src/components/three/Installation.tsx",
                lineNumber: 330,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Portal, {
                mats: mats
            }, void 0, false, {
                fileName: "[project]/src/components/three/Installation.tsx",
                lineNumber: 331,
                columnNumber: 7
            }, this),
            hi && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Network, {
                mats: mats
            }, void 0, false, {
                fileName: "[project]/src/components/three/Installation.tsx",
                lineNumber: 332,
                columnNumber: 14
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Fragments, {
                mats: mats,
                count: hi ? 44 : 16
            }, void 0, false, {
                fileName: "[project]/src/components/three/Installation.tsx",
                lineNumber: 333,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/three/Installation.tsx",
        lineNumber: 307,
        columnNumber: 5
    }, this);
}
_s6(Installation, "QTLWI/p+WBZHG4VL4Zrczl7c9n0=", false, function() {
    return [
        useMaterials,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c5 = Installation;
var _c, _c1, _c2, _c3, _c4, _c5;
__turbopack_context__.k.register(_c, "TimelineOrbit");
__turbopack_context__.k.register(_c1, "GlassLayers");
__turbopack_context__.k.register(_c2, "Portal");
__turbopack_context__.k.register(_c3, "Network");
__turbopack_context__.k.register(_c4, "Fragments");
__turbopack_context__.k.register(_c5, "Installation");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/three/Scene.tsx [app-client] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Scene
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/react-three-fiber.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export D as useThree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Environment$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/Environment.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Lightformer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/Lightformer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$three$2f$Installation$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/three/Installation.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sceneState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/sceneState.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
const { damp, lerp } = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"];
const target = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
function useLayout() {
    _s();
    const { size } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useLayout.useMemo": ()=>{
            const aspect = size.width / Math.max(size.height, 1);
            if (aspect > 1.15) return {
                pos: [
                    1.6,
                    -0.05
                ],
                scale: 1
            };
            if (aspect > 0.8) return {
                pos: [
                    0.9,
                    0.35
                ],
                scale: 0.82
            };
            return {
                pos: [
                    0,
                    1.3
                ],
                scale: 0.52
            };
        }
    }["useLayout.useMemo"], [
        size.width,
        size.height
    ]);
}
_s(useLayout, "DA640KzBwydw5cYKcKlEfaiCofU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"]
    ];
});
/** Camera flight: drifts in on scroll, follows the pointer slightly. */ function Rig({ layout }) {
    _s1();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "Rig.useFrame": (state, dt)=>{
            const s = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sceneState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sceneState"].scroll;
            const e = s * s * (3 - 2 * s);
            const cam = state.camera;
            const px = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sceneState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sceneState"].reduced ? 0 : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sceneState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sceneState"].px;
            const py = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sceneState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sceneState"].reduced ? 0 : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sceneState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sceneState"].py;
            const tx = lerp(0, layout.pos[0], e) + px * 0.35;
            const ty = lerp(0, layout.pos[1], e) + py * 0.2;
            cam.position.x = damp(cam.position.x, tx, 2.5, dt);
            cam.position.y = damp(cam.position.y, ty + 0.15, 2.5, dt);
            cam.position.z = damp(cam.position.z, lerp(7.6, 4.8, e), 2.5, dt);
            target.set(lerp(0, layout.pos[0], e), lerp(0, layout.pos[1], e), 0);
            cam.lookAt(target);
            if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sceneState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sceneState"].ready) __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sceneState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sceneState"].ready = true;
        }
    }["Rig.useFrame"]);
    return null;
}
_s1(Rig, "xC67171NPRcCAzsbrenetil66NI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c = Rig;
function World({ quality }) {
    _s2();
    const layout = useLayout();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("color", {
                attach: "background",
                args: [
                    "#0a0a0b"
                ]
            }, void 0, false, {
                fileName: "[project]/src/components/three/Scene.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("fog", {
                attach: "fog",
                args: [
                    "#0a0a0b",
                    7,
                    15
                ]
            }, void 0, false, {
                fileName: "[project]/src/components/three/Scene.tsx",
                lineNumber: 48,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Environment$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Environment"], {
                resolution: quality === "high" ? 512 : 256,
                frames: 1,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Lightformer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Lightformer"], {
                        form: "rect",
                        intensity: 2.4,
                        position: [
                            0,
                            5,
                            -3
                        ],
                        "rotation-x": Math.PI / 2,
                        scale: [
                            12,
                            1.2,
                            1
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/Scene.tsx",
                        lineNumber: 51,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Lightformer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Lightformer"], {
                        form: "rect",
                        intensity: 1.6,
                        position: [
                            -6,
                            1,
                            1
                        ],
                        "rotation-y": Math.PI / 2,
                        scale: [
                            8,
                            0.6,
                            1
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/Scene.tsx",
                        lineNumber: 52,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Lightformer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Lightformer"], {
                        form: "rect",
                        intensity: 1.2,
                        position: [
                            6,
                            -1,
                            0
                        ],
                        "rotation-y": -Math.PI / 2,
                        scale: [
                            8,
                            0.8,
                            1
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/Scene.tsx",
                        lineNumber: 53,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Lightformer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Lightformer"], {
                        form: "ring",
                        intensity: 1.4,
                        position: [
                            2,
                            2,
                            6
                        ],
                        scale: 3
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/Scene.tsx",
                        lineNumber: 54,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Lightformer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Lightformer"], {
                        form: "rect",
                        intensity: 0.5,
                        position: [
                            0,
                            -5,
                            0
                        ],
                        "rotation-x": -Math.PI / 2,
                        scale: [
                            10,
                            10,
                            1
                        ],
                        color: "#8a8a86"
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/Scene.tsx",
                        lineNumber: 55,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/three/Scene.tsx",
                lineNumber: 49,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                position: [
                    3,
                    4,
                    5
                ],
                intensity: 0.6
            }, void 0, false, {
                fileName: "[project]/src/components/three/Scene.tsx",
                lineNumber: 57,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rig, {
                layout: layout
            }, void 0, false, {
                fileName: "[project]/src/components/three/Scene.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$three$2f$Installation$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Installation"], {
                quality: quality,
                layout: layout
            }, void 0, false, {
                fileName: "[project]/src/components/three/Scene.tsx",
                lineNumber: 59,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/three/Scene.tsx",
        lineNumber: 46,
        columnNumber: 5
    }, this);
}
_s2(World, "GROKTXB8EJyjsUkj6iKlqmRinRA=", false, function() {
    return [
        useLayout
    ];
});
_c1 = World;
function Scene({ active }) {
    _s3();
    const [quality, setQuality] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("low");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Scene.useEffect": ()=>{
            const strong = (navigator.hardwareConcurrency ?? 4) >= 6 && window.innerWidth >= 900;
            setQuality(strong ? "high" : "low");
        }
    }["Scene.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Canvas"], {
        frameloop: active ? "always" : "never",
        dpr: quality === "high" ? [
            1,
            1.75
        ] : [
            1,
            1.25
        ],
        camera: {
            position: [
                0,
                0.15,
                7.6
            ],
            fov: 38,
            near: 0.1,
            far: 40
        },
        gl: {
            antialias: true,
            powerPreference: "high-performance",
            toneMapping: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACESFilmicToneMapping"]
        },
        "aria-hidden": true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(World, {
            quality: quality
        }, void 0, false, {
            fileName: "[project]/src/components/three/Scene.tsx",
            lineNumber: 79,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/three/Scene.tsx",
        lineNumber: 72,
        columnNumber: 5
    }, this);
}
_s3(Scene, "q+XDvcUeSE3LkODEVwPszUK8Tlc=");
_c2 = Scene;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "Rig");
__turbopack_context__.k.register(_c1, "World");
__turbopack_context__.k.register(_c2, "Scene");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/three/Scene.tsx [app-client] (ecmascript, next/dynamic entry)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/components/three/Scene.tsx [app-client] (ecmascript)"));
})]);

//# sourceMappingURL=src_components_three_08qj959cns7-y._.js.map