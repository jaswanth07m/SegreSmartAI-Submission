import { describe, expect, it } from 'vitest';
import { WASTE_SEGREGATOR_SYSTEM_PROMPT } from './agentPrompt';

describe('waste segregator system prompt', () => {
  it('requires JSON-only GHMC-aware classification output', () => {
    expect(WASTE_SEGREGATOR_SYSTEM_PROMPT).toContain('Respond ONLY in JSON');
    expect(WASTE_SEGREGATOR_SYSTEM_PROMPT).toContain('Hyderabad, India');
    expect(WASTE_SEGREGATOR_SYSTEM_PROMPT).toContain('ghmc_note');
    expect(WASTE_SEGREGATOR_SYSTEM_PROMPT).toContain(
      'Wet | Dry | Hazardous | E-Waste | Recyclable',
    );
  });
});
