// Export the root service
export { default as rootService } from './root'

// Note: Listeners (effectors, coordinators, reducers, projectors) are separate
// components that can be created and registered with services as needed.
// They are not part of the service structure itself.

// Re-export NSE types for convenience
export type {
  Message,
  Dispatch,
  Listener,
  EffectorListener,
  CoordinatorListener,
  ReducerListener,
  ProjectorListener,
  Subscriber
} from '@the-goat-cloud/nse'
