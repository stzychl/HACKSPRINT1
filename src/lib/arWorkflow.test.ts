import { describe, expect, it } from 'vitest'
import { arWorkflowReducer, INITIAL_WORKFLOW } from './arWorkflow'

describe('arWorkflowReducer', () => {
  it('advances and clamps between steps', () => {
    let state = arWorkflowReducer(INITIAL_WORKFLOW, { type: 'BACK' })
    expect(state.step).toBe(1)
    for (let i = 0; i < 5; i += 1) state = arWorkflowReducer(state, { type: 'NEXT' })
    expect(state.step).toBe(4)
    state = arWorkflowReducer(state, { type: 'BACK' })
    expect(state.step).toBe(3)
  })

  it('moves from scan to upload when a frame is attached', () => {
    const state = arWorkflowReducer(INITIAL_WORKFLOW, {
      type: 'SET_CAPTURED',
      dataUrl: 'data:image/png;base64,abc',
    })
    expect(state.step).toBe(2)
    expect(state.capturedDataUrl).toContain('data:image/png')
  })

  it('tracks the selected issue type and resets', () => {
    let state = arWorkflowReducer(INITIAL_WORKFLOW, {
      type: 'SET_ISSUE_TYPE',
      issueType: 'Cable Harness Chafe',
    })
    state = arWorkflowReducer(state, { type: 'MARK_FIXED' })
    expect(state.issueType).toBe('Cable Harness Chafe')
    expect(state.fixed).toBe(true)
    state = arWorkflowReducer(state, { type: 'RESET' })
    expect(state).toEqual(INITIAL_WORKFLOW)
  })
})
