import { useRef, useState } from "react";
import { useMotionSystem } from "./hooks/useMotionSystem";
import { HeroSection } from "./components/HeroSection";
import { SignalsAndInstallSection } from "./components/SignalsAndInstallSection";
import { ControlPlaneAndThreats } from "./components/ControlPlaneAndThreats";
import { FaqFooterAndModal } from "./components/FaqFooterAndModal";

export function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [replayOpen, setReplayOpen] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return new URLSearchParams(window.location.search).get("modal") === "replay";
  });

  useMotionSystem(rootRef);

  return (
    <div ref={rootRef} className="page-shell">
      {/* Atmospheric Desktop Cursor Label Follower */}
      <div className="custom-cursor" data-cursor aria-hidden="true">
        <span data-cursor-text />
      </div>

      <main>
        <HeroSection onOpenReplay={() => setReplayOpen(true)} />
        <SignalsAndInstallSection onOpenReplay={() => setReplayOpen(true)} />
        <ControlPlaneAndThreats />
        <FaqFooterAndModal
          replayOpen={replayOpen}
          onCloseReplay={() => setReplayOpen(false)}
        />
      </main>
    </div>
  );
}

export default App;
