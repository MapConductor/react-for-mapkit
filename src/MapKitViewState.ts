import { useState } from 'react';
import {
  MapKitViewState,
  type MapKitViewStateInterface,
  type MapKitViewStateParams,
} from '@mapconductor/js-for-mapkit';

// The view state itself lives in @mapconductor/js-for-mapkit, shared with
// vue-for-mapkit. Only the React hook stays here.
export { MapKitViewState };
export type { MapKitViewStateInterface, MapKitViewStateParams };

export function useMapKitViewState(params: MapKitViewStateParams = {}): MapKitViewStateInterface {
  const [state] = useState(() => new MapKitViewState(params));
  return state;
}
