// ActiveModals.jsx
import { useEffect } from "react";
import { useInteraction } from "../interactions/InteractionContext";
import TerminalModal from "./TerminalModal";
import FolderModal from "./FolderModal";
import ProjectDetailModal from "./ProjectDetailModal";
import TimelineModal from "./TimelineModal";
import BooksModal from "./BooksModal";
import PhoneModal from "./PhoneModal";

export default function ActiveModals() {
    const { activePanel, activeCategory, closePanel, projectDetailOpen, selectedProject, closeProjectDetail } =
        useInteraction();

    // Hierarchical Escape: a project detail view closes first, the active
    // panel second. Clicking the backdrop of the detail view closes it too.
    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key !== "Escape") return;
            if (projectDetailOpen) {
                closeProjectDetail();
                return;
            }
            if (!activePanel) return;
            closePanel();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [activePanel, closePanel, projectDetailOpen, closeProjectDetail]);

    // The detail view is independent of activePanel: the Projects drawer
    // stays open behind it, so the user can open another file after closing.
    if (projectDetailOpen && selectedProject) {
        return (
            <div
                className="fixed inset-0 z-[9999] pointer-events-auto flex items-center justify-center"
                onClick={closeProjectDetail}
            >
                <ProjectDetailModal project={selectedProject} onClose={closeProjectDetail} />
            </div>
        );
    }

    if (!activePanel) return null;

    let modalContent = null;

    if (activePanel === "monitor") {
        modalContent = <TerminalModal onClose={closePanel} initialCommand={activeCategory || "whoami"} />;
    } else if (activePanel === "drawer") {
        modalContent = <FolderModal category={activeCategory || "Projects"} onClose={closePanel} />;
    } else if (activePanel === "calendar") {
        modalContent = <TimelineModal onClose={closePanel} />;
    } else if (activePanel === "books") {
        modalContent = <BooksModal onClose={closePanel} />;
    } else if (activePanel === "phone") {
        modalContent = <PhoneModal onClose={closePanel} />;
    }

    if (!modalContent) return null;

    // Render inside a guaranteed top-level stacking container overlay
    return (
        <div className="fixed inset-0 z-[9999] pointer-events-auto flex items-center justify-center">
            {modalContent}
        </div>
    );
}