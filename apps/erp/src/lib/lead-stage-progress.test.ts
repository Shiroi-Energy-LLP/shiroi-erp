import { describe, expect, it } from 'vitest';
import { computeStageProgress } from './lead-stage-progress';

describe('computeStageProgress', () => {
  it('fills the detailed path before the current stage', () => {
    const p = computeStageProgress('design_confirmed', []);
    expect(p.contacted).toBe('done');
    expect(p.site_survey_done).toBe('done');
    expect(p.design_confirmed).toBe('current');
    expect(p.quick_quote_sent).toBe('none');
    expect(p.negotiation).toBe('none');
  });

  it('treats a quick-quote-only won lead as Path A', () => {
    const p = computeStageProgress('won', ['contacted', 'quick_quote_sent']);
    expect(p.quick_quote_sent).toBe('done');
    expect(p.won).toBe('done');
    expect(p.site_survey_scheduled).toBe('none');
    expect(p.negotiation).toBe('none');
  });

  it('fills tail stages before the current tail stage', () => {
    const p = computeStageProgress('closure_soon', ['site_survey_done']);
    expect(p.detailed_proposal_sent).toBe('done');
    expect(p.negotiation).toBe('done');
    expect(p.closure_soon).toBe('current');
    expect(p.won).toBe('none');
  });

  it('shows only reached stages for lost leads', () => {
    const p = computeStageProgress('lost', ['contacted', 'site_survey_scheduled']);
    expect(p.contacted).toBe('done');
    expect(p.site_survey_scheduled).toBe('done');
    expect(p.site_survey_done).toBe('none');
  });

  it('shows nothing for a new lead', () => {
    const p = computeStageProgress('new', []);
    expect(Object.values(p).every((s) => s === 'none')).toBe(true);
  });
});
