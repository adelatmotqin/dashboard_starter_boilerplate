import Service, { CoordinatorListener } from '@the-goat-cloud/nse'

// Root service state interface
interface RootState {
  isInitialized: boolean
  services: string[]
  lastActivity: number | null
  errors: Array<{
    id: string
    message: string
    timestamp: number
    service?: string
  }>
}

// Initial state for the root service
const initialState: RootState = {
  isInitialized: false,
  services: [],
  lastActivity: null,
  errors: []
}

// State validation function
const validateState = (state: object): boolean | string => {
  const s = state as RootState

  if (typeof s.isInitialized !== 'boolean') {
    return 'isInitialized must be a boolean'
  }

  if (!Array.isArray(s.services)) {
    return 'services must be an array'
  }

  if (s.lastActivity !== null && typeof s.lastActivity !== 'number') {
    return 'lastActivity must be a number or null'
  }

  if (!Array.isArray(s.errors)) {
    return 'errors must be an array'
  }

  return true
}

// Error handler for the root service
const errorHandler = (error: Error, message?: any, dispatch?: any) => {
  console.error('[Root Service Error]:', error.message, { message, error })

  // Add error to state if dispatch is available
  if (dispatch) {
    dispatch({
      title: 'error.occurred',
      type: 'event',
      payload: {
        id: generateId(),
        message: error.message,
        timestamp: Date.now(),
        service: message?.from || 'root'
      }
    }).catch((err: Error) => {
      console.error('[Root Service] Failed to dispatch error event:', err)
    })
  }
}

// ID generator function
const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

// Fallback listener for unhandled messages
const fallbackListener: CoordinatorListener = {
  name: 'rootFallback',
  type: 'coordinator',
  trigger: '*',
  description: 'Handles unhandled messages in the root service',
  handler: async (message) => {
    // console.warn('[Root Service] Unhandled message:', message.title, message)

    return null
  }
}

// Create the root service instance
export const rootService = new Service<RootState>({
  name: 'root',
  initialState,
  validateState,
  errorHandler,
  generateId,
  fallbackListener,
  description: 'Root service for joeher.dev application',
  documentation: {
    purpose:
      'Manages the overall application state and coordinates between child services',
    responsibilities: [
      'Service initialization and lifecycle management',
      'Global error handling and logging',
      'Cross-service communication coordination',
      'Application-wide state management'
    ]
  }
})

export default rootService
