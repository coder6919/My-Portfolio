// ProjectDetailModal.jsx
// Polished detail overlay for a project file clicked in the 3D drawer.
// Displays the real project data from portfolioData.js: title, category,
// description, screenshots (up to 2, omitted gracefully when missing), tech
// stack and the GitHub/Live links. Matches the dark pixel-art palette and
// monospace style of the other workspace modals.
import { useEffect } from "react";

export default function ProjectDetailModal({ project, onClose }) {
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "";
        };
    }, []);

    const screenshots = (project.screenshots || []).slice(0, 2).filter(Boolean);
    const hasSecond = screenshots.length === 2;

    return (
        <div
            className="relative max-w-[560px] w-full max-h-[85vh] overflow-y-auto bg-[#1e1b24] border-2 border-[#3b3245] rounded-lg shadow-2xl font-mono"
            onClick={(e) => e.stopPropagation()}
        >
            {/* Header: terminal dots + title + close */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#241f2e] border-b border-[#3b3245]">
                <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#ef4444] inline-block" />
                    <span className="w-3 h-3 rounded-full bg-[#f59e0b] inline-block" />
                    <span className="w-3 h-3 rounded-full bg-[#10b981] inline-block" />
                    <span className="ml-2 text-xs font-bold text-[#fcd34d]">Project Detail</span>
                </div>
                <button
                    onClick={onClose}
                    className="text-xs font-bold text-slate-400 hover:text-white bg-slate-800 border border-slate-700 rounded px-2.5 py-1 cursor-pointer"
                >
                    ✕ Close
                </button>
            </div>

            <div className="p-5 space-y-4">
                {/* Title + category */}
                <div>
                    <h2 className="text-lg font-bold text-white tracking-wide">{project.title}</h2>
                    <span className="text-[10px] text-[#fcd34d] bg-[#2a2433] border border-[#3b3245] rounded-md px-2 py-0.5 mt-1.5 inline-block">
                        {project.category}
                    </span>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-300 leading-relaxed">{project.description}</p>

                {/* Screenshots — one or two; nothing rendered when a project has none */}
                {screenshots.length > 0 && (
                    <div className={hasSecond ? "grid grid-cols-2 gap-2" : ""}>
                        {screenshots.map((src, i) => (
                            <img
                                key={src}
                                src={src}
                                alt={`${project.title} — screenshot ${i + 1}`}
                                loading="lazy"
                                className={`rounded border border-[#3b3245] object-cover ${hasSecond ? "h-44" : "w-full h-52"}`}
                            />
                        ))}
                    </div>
                )}

                {/* Tech stack */}
                <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748b] mb-1.5">Tech Stack</div>
                    <div className="flex flex-wrap gap-1.5">
                        {(project.stack || []).map((t) => (
                            <span key={t} className="text-[9px] bg-[#0f1422] text-[#38bdf8] px-2 py-0.5 rounded border border-[#1e293b]">
                                {t}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Links — omit when a project lacks them */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="text-[#fcd34d] hover:underline font-bold">
                            ↗ GitHub
                        </a>
                    )}
                    {project.live && (
                        <a href={project.live} target="_blank" rel="noreferrer" className="text-[#34d399] hover:underline font-bold">
                            ↗ Live Demo
                        </a>
                    )}
                </div>
            </div>

            <div className="px-4 pb-3 text-[10px] text-slate-500 border-t border-[#3b3245]">
                Press Esc or [x] to return to the drawer
            </div>
        </div>
    );
}
