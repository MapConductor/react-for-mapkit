import { MapKitViewStateInterface, MapKitViewStateParams } from '@mapconductor/js-for-mapkit';
export { MapConductorPointAnnotationData, MapKitActualCircle, MapKitActualMap, MapKitActualMarker, MapKitActualPolygon, MapKitActualPolyline, MapKitActualRasterLayer, MapKitCameraParams, MapKitCircleController, MapKitCircleOverlayRenderer, MapKitConfig, MapKitDesignTypeChangeHandler, MapKitGroundImageController, MapKitGroundImageOverlay, MapKitGroundImageOverlayRenderer, MapKitLoadOptions, MapKitMapDesign, MapKitMapDesignType, MapKitMapDesignTypeInterface, MapKitMarkerController, MapKitMarkerRenderer, MapKitPolygonController, MapKitPolygonOverlayRenderer, MapKitPolylineController, MapKitPolylineOverlayRenderer, MapKitProvider, MapKitRasterLayerController, MapKitRasterLayerOverlayRenderer, MapKitViewController, MapKitViewHolder, MapKitViewState, MapKitViewStateInterface, MapKitViewStateParams, MapKitZoomAltitudeConverter, createMapConductorPointAnnotation, loadMapKit, toMapCameraPosition, toMapKitCameraParams } from '@mapconductor/js-for-mapkit';
import React from 'react';
import { MapViewBaseProps, MarkerTilingOptions, PolylineTilingOptions, CircleTilingOptions, GeoRectBounds } from '@mapconductor/js-sdk-core';

interface MapKitMapViewProps extends MapViewBaseProps<MapKitViewStateInterface> {
    style?: React.CSSProperties;
    containerStyle?: React.CSSProperties;
    markerTilingOptions?: MarkerTilingOptions;
    /**
     * When to draw polylines as raster tiles ({@link PolylineTilingOptions.Default} if omitted).
     * Read when the map is created; a later value applies from the next time the polylines are
     * handed to the map.
     */
    polylineTilingOptions?: PolylineTilingOptions;
    /**
     * When to draw circles as raster tiles ({@link CircleTilingOptions.Default} if omitted).
     * Read when the map is created; a later value applies from the next time the circles are
     * handed to the map.
     */
    circleTilingOptions?: CircleTilingOptions;
    minZoom?: number;
    maxZoom?: number;
    /** Restricts panning so the camera center cannot leave this rectangle. */
    restrictBounds?: GeoRectBounds;
    onError?: (error: Error) => void;
    children?: React.ReactNode;
}
/**
 * Apple MapKit React component. Web port of `MapKitMapView` (MapKitMapView.swift).
 */
declare function MapKitMapView({ state, mapStyle, onStyleDiagnostics, className, style, containerStyle, markerTilingOptions, polylineTilingOptions, circleTilingOptions, minZoom, maxZoom, restrictBounds, cameraRestriction, onError, onMapLoaded, onMapClick, onMapLongClick, onCameraMoveStart, onCameraMove, onCameraMoveEnd, children, }: MapKitMapViewProps): React.JSX.Element;

declare function useMapKitViewState(params?: MapKitViewStateParams): MapKitViewStateInterface;

export { MapKitMapView, useMapKitViewState };
export type { MapKitMapViewProps };
