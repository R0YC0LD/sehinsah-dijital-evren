"use client";

import { useState } from "react";
import { MusicStartGate } from "@/components/audio/MusicStartGate";
import { ChaosAudio } from "@/components/global/ChaosAudio";
import { ChaosGlitch } from "@/components/global/ChaosGlitch";
import { ScrollProgress } from "@/components/global/ScrollProgress";
import { GlobalFallingLayer } from "@/components/global/GlobalFallingLayer";
import { FinalSection } from "@/components/sections/FinalSection";
import { Header } from "@/components/layout/Header";
import { InteractiveMenu } from "@/components/menu/InteractiveMenu";
import {
  AudioPreviewProvider,
  useAudioPreviewContext,
} from "@/components/providers/AudioPreviewProvider";
import { ChaosProvider } from "@/components/providers/ChaosProvider";
import { DeepEntropy } from "@/components/easteregg/DeepEntropyProvider";
import { EntropyProvider } from "@/components/easteregg/EntropyProvider";
import { SpotifyPlaybackProvider } from "@/components/providers/SpotifyPlaybackProvider";
import { releaseSlug } from "@/lib/release/slug";
import type { MusicCatalog } from "@/lib/spotify/types";
import { useLenis } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Props = {
  children: React.ReactNode;
  catalog: MusicCatalog;
};

function ShellInner({ children, catalog }: Props) {
  const release = catalog.latestRelease?.verified ? catalog.latestRelease : null;
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const { stopPreview } = useAudioPreviewContext();
  useLenis(!reduced, menuOpen);

  return (
    <>
      <div className="chaos-red-wash" aria-hidden="true" />
      <Header menuOpen={menuOpen} onMenuToggle={() => setMenuOpen((v) => !v)} />
      <InteractiveMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onStopAudio={stopPreview}
        latest={
          release?.imageUrl
            ?{ name: release.name, imageUrl: release.imageUrl, href: `/muzik/${releaseSlug(release, catalog.releases)}` }
            : null
        }
      />
      <GlobalFallingLayer />
      <ScrollProgress />
      <ChaosAudio />
      <ChaosGlitch />
      {children}
      <FinalSection />
      <MusicStartGate />
    </>
  );
}

export function SiteShell({ children, catalog }: Props) {
  return (
    <ChaosProvider>
      <AudioPreviewProvider>
        <SpotifyPlaybackProvider>
          <EntropyProvider>
            <DeepEntropy>
              <ShellInner catalog={catalog}>{children}</ShellInner>
            </DeepEntropy>
          </EntropyProvider>
        </SpotifyPlaybackProvider>
      </AudioPreviewProvider>
    </ChaosProvider>
  );
}
