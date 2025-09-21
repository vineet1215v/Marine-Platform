import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Slider } from "./ui/slider";
import { 
  Map, 
  MapPin, 
  Layers, 
  Filter, 
  ZoomIn, 
  ZoomOut,
  Maximize2,
  RotateCcw,
  Info,
  Fish,
  Thermometer,
  Droplet,
  Activity,
  AlertTriangle
} from 'lucide-react';

interface InteractiveMapProps {
  height?: number;
  showControls?: boolean;
  showLegend?: boolean;
  showDataPoints?: boolean;
  data?: MapDataPoint[];
  onDataPointClick?: (dataPoint: MapDataPoint) => void;
  className?: string;
}

interface MapDataPoint {
  id: string;
  lat: number;
  lng: number;
  type: 'survey' | 'species' | 'temperature' | 'pollution' | 'protected';
  value: number;
  label: string;
  description?: string;
  risk?: 'low' | 'medium' | 'high';
}

export function InteractiveMap({ 
  height = 400, 
  showControls = true, 
  showLegend = true,
  showDataPoints = true,
  data = [],
  onDataPointClick,
  className = ""
}: InteractiveMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(50);
  const [selectedLayer, setSelectedLayer] = useState('all');
  const [timeRange, setTimeRange] = useState([2020, 2024]);
  const [selectedDataPoint, setSelectedDataPoint] = useState<MapDataPoint | null>(null);
  const [mapCenter, setMapCenter] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // Default data points for demonstration
  const defaultDataPoints: MapDataPoint[] = [
    {
      id: 'arabian-1',
      lat: 15.2993,
      lng: 74.1240,
      type: 'species',
      value: 85,
      label: 'High Biodiversity Zone',
      description: '245 species recorded, high tuna population',
      risk: 'low'
    },
    {
      id: 'bengal-1', 
      lat: 21.2787,
      lng: 81.8661,
      type: 'temperature',
      value: 28.5,
      label: 'Temperature Monitoring Station',
      description: 'Average temperature: 28.5°C, rising trend',
      risk: 'medium'
    },
    {
      id: 'coastal-1',
      lat: 12.9716,
      lng: 77.5946,
      type: 'pollution',
      value: 72,
      label: 'Pollution Hotspot',
      description: 'High microplastic concentration detected',
      risk: 'high'
    },
    {
      id: 'protected-1',
      lat: 11.9416,
      lng: 79.8083,
      type: 'protected',
      value: 95,
      label: 'Marine Protected Area',
      description: 'Pondicherry Marine Sanctuary - excellent conservation status',
      risk: 'low'
    },
    {
      id: 'survey-1',
      lat: 19.0760,
      lng: 72.8777,
      type: 'survey',
      value: 67,
      label: 'Mumbai Coast Survey',
      description: 'Recent fisheries assessment completed',
      risk: 'medium'
    }
  ];

  const mapDataPoints = data.length > 0 ? data : defaultDataPoints;

  const getDataPointColor = (dataPoint: MapDataPoint) => {
    switch (dataPoint.type) {
      case 'species':
        return '#10b981';
      case 'temperature':
        return '#f59e0b';
      case 'pollution':
        return '#ef4444';
      case 'protected':
        return '#3b82f6';
      case 'survey':
        return '#8b5cf6';
      default:
        return '#6b7280';
    }
  };

  const getRiskColor = (risk?: string) => {
    switch (risk) {
      case 'high':
        return '#ef4444';
      case 'medium':
        return '#f59e0b';
      case 'low':
        return '#10b981';
      default:
        return '#6b7280';
    }
  };

  const getDataPointIcon = (type: string) => {
    switch (type) {
      case 'species':
        return Fish;
      case 'temperature':
        return Thermometer;
      case 'pollution':
        return AlertTriangle;
      case 'protected':
        return Activity;
      case 'survey':
        return MapPin;
      default:
        return MapPin;
    }
  };

  // Convert lat/lng to screen coordinates
  const latLngToScreen = (lat: number, lng: number) => {
    const mapBounds = {
      north: 25,  // Northern India
      south: 8,   // Southern India  
      east: 85,   // Eastern India
      west: 68    // Western India
    };
    
    const x = ((lng - mapBounds.west) / (mapBounds.east - mapBounds.west)) * 100;
    const y = ((mapBounds.north - lat) / (mapBounds.north - mapBounds.south)) * 100;
    
    return { 
      x: Math.max(0, Math.min(100, x + mapCenter.x)), 
      y: Math.max(0, Math.min(100, y + mapCenter.y)) 
    };
  };

  // Handle map interactions
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - mapCenter.x, y: e.clientY - mapCenter.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    
    const newCenter = {
      x: Math.max(-50, Math.min(50, e.clientX - dragStart.x)),
      y: Math.max(-50, Math.min(50, e.clientY - dragStart.y))
    };
    setMapCenter(newCenter);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleDataPointClick = (dataPoint: MapDataPoint) => {
    setSelectedDataPoint(dataPoint);
    if (onDataPointClick) {
      onDataPointClick(dataPoint);
    }
  };

  const handleZoomIn = () => setZoom(Math.min(100, zoom + 10));
  const handleZoomOut = () => setZoom(Math.max(10, zoom - 10));
  const handleResetView = () => {
    setZoom(50);
    setMapCenter({ x: 0, y: 0 });
    setSelectedDataPoint(null);
  };

  const filteredDataPoints = mapDataPoints.filter(point => {
    if (selectedLayer === 'all') return true;
    return point.type === selectedLayer;
  });

  return (
    <div className={`relative bg-white rounded-lg border overflow-hidden ${className}`}>
      {/* Map Header */}
      <div className="p-4 border-b bg-gray-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Map className="h-5 w-5 text-[#003366]" />
            <h3 className="font-medium">Interactive Marine Data Map</h3>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="secondary" className="text-xs">
              {filteredDataPoints.length} data points
            </Badge>
            <Badge variant="outline" className="text-xs">
              Zoom: {zoom}%
            </Badge>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Map Controls */}
        {showControls && (
          <div className="w-64 border-r bg-gray-50 p-4 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Layer</label>
              <Select value={selectedLayer} onValueChange={setSelectedLayer}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Data</SelectItem>
                  <SelectItem value="species">Species</SelectItem>
                  <SelectItem value="temperature">Temperature</SelectItem>
                  <SelectItem value="pollution">Pollution</SelectItem>
                  <SelectItem value="protected">Protected Areas</SelectItem>
                  <SelectItem value="survey">Surveys</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Time Range: {timeRange[0]} - {timeRange[1]}
              </label>
              <Slider
                value={timeRange}
                onValueChange={setTimeRange}
                max={2024}
                min={2015}
                step={1}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Button
                size="sm"
                variant="outline"
                onClick={handleZoomIn}
                className="w-full"
              >
                <ZoomIn className="h-4 w-4 mr-2" />
                Zoom In
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={handleZoomOut}
                className="w-full"
              >
                <ZoomOut className="h-4 w-4 mr-2" />
                Zoom Out
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={handleResetView}
                className="w-full"
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset View
              </Button>
            </div>

            {selectedDataPoint && (
              <Card className="bg-white">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center">
                    {React.createElement(getDataPointIcon(selectedDataPoint.type), { 
                      className: "h-4 w-4 mr-2" 
                    })}
                    {selectedDataPoint.label}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">Value</span>
                    <span className="text-sm font-medium">{selectedDataPoint.value}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">Risk Level</span>
                    <Badge 
                      style={{ backgroundColor: getRiskColor(selectedDataPoint.risk) }}
                      className="text-white text-xs"
                    >
                      {selectedDataPoint.risk?.toUpperCase()}
                    </Badge>
                  </div>
                  {selectedDataPoint.description && (
                    <p className="text-xs text-gray-600 mt-2">
                      {selectedDataPoint.description}
                    </p>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Map Canvas */}
        <div className="flex-1 relative">
          <div
            ref={mapRef}
            className="relative bg-gradient-to-br from-blue-100 to-blue-200 cursor-move"
            style={{ height: `${height}px` }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {/* Background map representation */}
            <div className="absolute inset-0 opacity-30">
              {/* India coastline representation */}
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <path
                  d="M20,30 Q30,20 40,25 Q50,15 65,20 Q75,25 80,35 Q85,45 80,55 Q75,70 70,80 Q60,85 50,80 Q40,85 30,80 Q20,70 15,60 Q10,45 20,30 Z"
                  fill="rgba(34, 197, 94, 0.2)"
                  stroke="rgba(34, 197, 94, 0.4)"
                  strokeWidth="0.5"
                />
                {/* Arabian Sea */}
                <circle cx="15" cy="40" r="8" fill="rgba(59, 130, 246, 0.1)" />
                {/* Bay of Bengal */}
                <circle cx="70" cy="50" r="10" fill="rgba(59, 130, 246, 0.1)" />
              </svg>
            </div>

            {/* Grid overlay */}
            <div className="absolute inset-0 opacity-20">
              <svg className="w-full h-full">
                <defs>
                  <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#003366" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>

            {/* Data points */}
            {showDataPoints && filteredDataPoints.map((dataPoint) => {
              const position = latLngToScreen(dataPoint.lat, dataPoint.lng);
              const IconComponent = getDataPointIcon(dataPoint.type);
              
              return (
                <div
                  key={dataPoint.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer hover:scale-110 transition-transform"
                  style={{
                    left: `${position.x}%`,
                    top: `${position.y}%`,
                    transform: `scale(${zoom / 50}) translate(-50%, -50%)`
                  }}
                  onClick={() => handleDataPointClick(dataPoint)}
                >
                  <div
                    className="w-4 h-4 rounded-full flex items-center justify-center border-2 border-white shadow-lg animate-pulse"
                    style={{ backgroundColor: getDataPointColor(dataPoint) }}
                  >
                    <IconComponent className="h-2 w-2 text-white" />
                  </div>
                  
                  {/* Tooltip on hover */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-black text-white text-xs rounded whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
                    {dataPoint.label}
                  </div>
                </div>
              );
            })}

            {/* Scale indicator */}
            <div className="absolute bottom-4 left-4 bg-white/90 rounded px-2 py-1 text-xs">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-0.5 bg-black"></div>
                <span>~100 km</span>
              </div>
            </div>

            {/* Coordinates display */}
            <div className="absolute top-4 right-4 bg-white/90 rounded px-2 py-1 text-xs">
              Indian Ocean Region
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      {showLegend && (
        <div className="p-4 border-t bg-gray-50">
          <h4 className="font-medium text-sm mb-3">Legend</h4>
          <div className="grid grid-cols-5 gap-4">
            {[
              { type: 'species', label: 'Species Data', icon: Fish },
              { type: 'temperature', label: 'Temperature', icon: Thermometer },
              { type: 'pollution', label: 'Pollution', icon: AlertTriangle },
              { type: 'protected', label: 'Protected Areas', icon: Activity },
              { type: 'survey', label: 'Survey Points', icon: MapPin }
            ].map((item) => {
              const IconComponent = item.icon;
              return (
                <div key={item.type} className="flex items-center space-x-2">
                  <div
                    className="w-3 h-3 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: getDataPointColor({ type: item.type } as MapDataPoint) }}
                  >
                    <IconComponent className="h-2 w-2 text-white" />
                  </div>
                  <span className="text-xs text-gray-600">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}