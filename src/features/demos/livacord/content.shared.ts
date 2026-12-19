import type { TechBadge } from './types';

export const SHARED_TECH_STACK: readonly TechBadge[] = [
  { name: 'LiveKit SFU', category: 'WebRTC' },
  { name: 'React 19', category: 'UI' },
  { name: 'TypeScript', category: 'Strict' },
  { name: '../../../components/primitives', category: 'Design Kit' },
  { name: 'Node.js / Go', category: 'Backend' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'Redis', category: 'Presence' },
  { name: 'Docker Compose', category: 'Self-Hosted' },
];

export const EMBEDDED_SNIPPET = `import { WorkspaceProvider, LiveKitWorkspace } from '@livacord/react';
import { useHostAuth } from './auth/useHostAuth';

export function TeamRoomsPage() {
  const { user, getAccessToken } = useHostAuth();

  return (
    <WorkspaceProvider
      livekitUrl={import.meta.env.VITE_LIVEKIT_URL}
      authAdapter={{ user, getAccessToken }}
    >
      <LiveKitWorkspace theme="auto" />
    </WorkspaceProvider>
  );
}`;

export const STANDALONE_SNIPPET = `# LiveKit SFU + Redis + Backend API + Frontend
docker compose up -d

# Signaling: wss://rtc.livacord.local (TCP 443 -> 7880)
# WebRTC Media: UDP 7882 / 50000-60000 + Built-in TURN/TLS
# LIVEKIT_API_SECRET stays strictly on the backend container`;

export const QUICK_START_COMMAND =
  'git clone https://github.com/umitunc/livacord && cd livacord && docker compose up -d';
