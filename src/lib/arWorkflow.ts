export type ArStep = 1 | 2 | 3 | 4

export interface ArWorkflowState {
  step: ArStep
  issueType: string
  capturedDataUrl: string
  verifyDataUrl: string
  fixed: boolean
}

export type ArWorkflowAction =
  | { type: 'SET_STEP'; step: ArStep }
  | { type: 'NEXT' }
  | { type: 'BACK' }
  | { type: 'SET_ISSUE_TYPE'; issueType: string }
  | { type: 'SET_CAPTURED'; dataUrl: string }
  | { type: 'SET_VERIFY'; dataUrl: string }
  | { type: 'MARK_FIXED' }
  | { type: 'RESET' }

export const ISSUE_TYPES = [
  'Grease / Seal Wear',
  'Cable Harness Chafe',
  'Encoder Drift / Backlash',
  'Surface Impact / Dent',
] as const

export const INITIAL_WORKFLOW: ArWorkflowState = {
  step: 1,
  issueType: ISSUE_TYPES[0],
  capturedDataUrl: '',
  verifyDataUrl: '',
  fixed: false,
}

export function arWorkflowReducer(
  state: ArWorkflowState,
  action: ArWorkflowAction,
): ArWorkflowState {
  switch (action.type) {
    case 'SET_STEP':
      return { ...state, step: action.step }
    case 'NEXT':
      return state.step === 4 ? state : { ...state, step: (state.step + 1) as ArStep }
    case 'BACK':
      return state.step === 1 ? state : { ...state, step: (state.step - 1) as ArStep }
    case 'SET_ISSUE_TYPE':
      return { ...state, issueType: action.issueType }
    case 'SET_CAPTURED':
      return {
        ...state,
        capturedDataUrl: action.dataUrl,
        step: state.step === 1 ? 2 : state.step,
      }
    case 'SET_VERIFY':
      return { ...state, verifyDataUrl: action.dataUrl }
    case 'MARK_FIXED':
      return { ...state, fixed: true, step: 4 }
    case 'RESET':
      return { ...INITIAL_WORKFLOW }
    default:
      return state
  }
}
