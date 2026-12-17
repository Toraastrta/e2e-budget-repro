import { web } from '@e2e-dev/web';

// A stand-in model, so the repro needs no API key. It answers in prose
// whenever a tool call is forced, as a provider that downgrades the forced
// choice to `auto` lets a model do, and concludes when the choice is `auto`.
// It logs every call it gets.
let calls = 0;
const model = {
  specificationVersion: 'v4',
  provider: 'repro',
  modelId: 'prose-when-forced',
  supportedUrls: {},
  async doGenerate(options: { toolChoice?: { type: string; toolName?: string } }) {
    calls += 1;
    const choice = options.toolChoice?.type === 'tool' ? `tool:${options.toolChoice.toolName}` : (options.toolChoice?.type ?? 'none');
    const usage = { inputTokens: { total: 1, noCache: 1, cacheRead: 0, cacheWrite: 0 }, outputTokens: { total: 1, text: 1, reasoning: 0 }, totalTokens: 2 };
    if (choice !== 'auto') {
      console.log(`  model call ${calls}, tool choice ${choice}: answers in prose`);
      return { content: [{ type: 'text', text: 'Let me look around first.' }], finishReason: { unified: 'stop', raw: 'end_turn' }, usage, warnings: [] };
    }
    console.log(`  model call ${calls}, tool choice ${choice}: calls complete_step`);
    const input = JSON.stringify({ status: 'passed', summary: 'done' });
    return { content: [{ type: 'tool-call', toolCallId: `t${calls}`, toolName: 'complete_step', input }], finishReason: { unified: 'tool-calls', raw: 'tool_use' }, usage, warnings: [] };
  },
  async doStream(): Promise<never> {
    throw new Error('not used');
  },
};

export default {
  targets: [{ name: 'web', engine: web(), app: { url: new URL('./pages/index.html', import.meta.url).href } }],
  agents: { default: { model: model as never, maxModelCalls: 1 } },
  cache: 'off',
};
