import { RealtimeAgent, RealtimeSession } from '@openai/agents/realtime';

let session: RealtimeSession | null = null;
let sessionActive = false;

export function setupSessionButton(sessionBtn: HTMLButtonElement) {
  const agent = new RealtimeAgent({
    name: 'Assistant',
    instructions: 'You are a helpful assistant.',
  });

  sessionBtn.addEventListener('click', async () => {
    if (!sessionActive) {
      session = new RealtimeSession(agent);
      await session.connect({
        apiKey: 'replace-with-your-api-key',
      });
      sessionActive = true;
      sessionBtn.textContent = 'Stop Session';
    } else if (session) {
      if (typeof session.close === 'function') {
        session.close();
      }
      sessionActive = false;
      sessionBtn.textContent = 'Start Session';
      session = null;
    }
  });
}
