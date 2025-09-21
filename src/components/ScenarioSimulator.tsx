import React, { useState } from 'react';
import { Layout } from './Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Slider } from "./ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { 
  Settings,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Target,
  DollarSign,
  Thermometer,
  Droplet,
  Fish,
  Factory,
  Zap,
  Save,
  Download,
  RotateCcw,
  Play,
  Pause
} from 'lucide-react';
import { useTranslation } from '../utils/translations';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

interface ScenarioSimulatorProps {
  user: any;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  language: 'en' | 'ml';
}

export function ScenarioSimulator({ user, onNavigate, onLogout, language }: ScenarioSimulatorProps) {
  const t = useTranslation(language);
  
  // Scenario parameters
  const [temperatureChange, setTemperatureChange] = useState([1.5]);
  const [fishingQuota, setFishingQuota] = useState([75]);
  const [pollutionLevel, setPollutionLevel] = useState([35]);
  const [protectedAreas, setProtectedAreas] = useState([25]);
  const [technologyAdoption, setTechnologyAdoption] = useState([60]);
  
  // Simulation controls
  const [isRunning, setIsRunning] = useState(false);
  const [selectedScenario, setSelectedScenario] = useState('current');
  const [timeframe, setTimeframe] = useState('5-years');

  // Calculate scenario results based on current parameters
  const scenarioResults = {
    temperature: temperatureChange[0],
    quota: fishingQuota[0],
    pollution: pollutionLevel[0],
    protection: protectedAreas[0],
    technology: technologyAdoption[0],
    
    // Projected outcomes (complex calculations simplified for demo)
    projectedYield: Math.max(1.0, 2.8 - (temperatureChange[0] * 0.15) - ((100 - fishingQuota[0]) * 0.008) - (pollutionLevel[0] * 0.005) + (protectedAreas[0] * 0.01) + (technologyAdoption[0] * 0.005)),
    
    biodiversityIndex: Math.max(0, 85 - (temperatureChange[0] * 6) - ((100 - fishingQuota[0]) * 0.2) - (pollutionLevel[0] * 0.4) + (protectedAreas[0] * 0.8) + (technologyAdoption[0] * 0.2)),
    
    economicImpact: Math.max(15, 45.2 * (fishingQuota[0] / 100) * (1 - temperatureChange[0] * 0.08) * (1 - pollutionLevel[0] * 0.003) * (1 + protectedAreas[0] * 0.002) * (1 + technologyAdoption[0] * 0.004)),
    
    carbonFootprint: Math.max(10, 150 - (protectedAreas[0] * 2) - (technologyAdoption[0] * 1.2) + (temperatureChange[0] * 15) + (pollutionLevel[0] * 0.8)),
    
    socialImpact: Math.max(30, 75 + (protectedAreas[0] * 0.5) + (technologyAdoption[0] * 0.3) - (temperatureChange[0] * 8) - (pollutionLevel[0] * 0.2))
  };

  // Generate time series data based on current parameters
  const generateTimeSeriesData = () => {
    return Array.from({ length: 10 }, (_, i) => {
      const year = 2024 + i;
      const timeDecay = i * 0.02; // Parameters change over time
      
      return {
        year: year.toString(),
        fishYield: Math.max(0.5, scenarioResults.projectedYield * (1 - timeDecay * temperatureChange[0])),
        biodiversity: Math.max(20, scenarioResults.biodiversityIndex * (1 - timeDecay * (temperatureChange[0] + pollutionLevel[0] * 0.01))),
        economics: Math.max(10, scenarioResults.economicImpact * (1 + timeDecay * (technologyAdoption[0] * 0.01 - temperatureChange[0] * 0.3))),
        carbon: Math.min(200, scenarioResults.carbonFootprint * (1 + timeDecay * (temperatureChange[0] + pollutionLevel[0] * 0.01 - protectedAreas[0] * 0.02)))
      };
    });
  };

  // Generate comparative data showing parameter effects
  const generateParameterEffectsData = () => {
    const baseScenario = { temp: 1.5, quota: 75, pollution: 35, protection: 25, tech: 60 };
    
    return [
      {
        parameter: 'Current Settings',
        fishYield: scenarioResults.projectedYield,
        biodiversity: scenarioResults.biodiversityIndex,
        economics: scenarioResults.economicImpact,
        carbon: scenarioResults.carbonFootprint
      },
      {
        parameter: '+1°C Temperature',
        fishYield: Math.max(1.0, 2.8 - ((temperatureChange[0] + 1) * 0.15) - ((100 - fishingQuota[0]) * 0.008) - (pollutionLevel[0] * 0.005) + (protectedAreas[0] * 0.01) + (technologyAdoption[0] * 0.005)),
        biodiversity: Math.max(0, 85 - ((temperatureChange[0] + 1) * 6) - ((100 - fishingQuota[0]) * 0.2) - (pollutionLevel[0] * 0.4) + (protectedAreas[0] * 0.8) + (technologyAdoption[0] * 0.2)),
        economics: Math.max(15, 45.2 * (fishingQuota[0] / 100) * (1 - (temperatureChange[0] + 1) * 0.08) * (1 - pollutionLevel[0] * 0.003) * (1 + protectedAreas[0] * 0.002) * (1 + technologyAdoption[0] * 0.004)),
        carbon: Math.max(10, 150 - (protectedAreas[0] * 2) - (technologyAdoption[0] * 1.2) + ((temperatureChange[0] + 1) * 15) + (pollutionLevel[0] * 0.8))
      },
      {
        parameter: '+20% Protection',
        fishYield: Math.max(1.0, 2.8 - (temperatureChange[0] * 0.15) - ((100 - fishingQuota[0]) * 0.008) - (pollutionLevel[0] * 0.005) + ((protectedAreas[0] + 20) * 0.01) + (technologyAdoption[0] * 0.005)),
        biodiversity: Math.max(0, 85 - (temperatureChange[0] * 6) - ((100 - fishingQuota[0]) * 0.2) - (pollutionLevel[0] * 0.4) + ((protectedAreas[0] + 20) * 0.8) + (technologyAdoption[0] * 0.2)),
        economics: Math.max(15, 45.2 * (fishingQuota[0] / 100) * (1 - temperatureChange[0] * 0.08) * (1 - pollutionLevel[0] * 0.003) * (1 + (protectedAreas[0] + 20) * 0.002) * (1 + technologyAdoption[0] * 0.004)),
        carbon: Math.max(10, 150 - ((protectedAreas[0] + 20) * 2) - (technologyAdoption[0] * 1.2) + (temperatureChange[0] * 15) + (pollutionLevel[0] * 0.8))
      },
      {
        parameter: '-20% Pollution',
        fishYield: Math.max(1.0, 2.8 - (temperatureChange[0] * 0.15) - ((100 - fishingQuota[0]) * 0.008) - ((pollutionLevel[0] - 20) * 0.005) + (protectedAreas[0] * 0.01) + (technologyAdoption[0] * 0.005)),
        biodiversity: Math.max(0, 85 - (temperatureChange[0] * 6) - ((100 - fishingQuota[0]) * 0.2) - ((pollutionLevel[0] - 20) * 0.4) + (protectedAreas[0] * 0.8) + (technologyAdoption[0] * 0.2)),
        economics: Math.max(15, 45.2 * (fishingQuota[0] / 100) * (1 - temperatureChange[0] * 0.08) * (1 - (pollutionLevel[0] - 20) * 0.003) * (1 + protectedAreas[0] * 0.002) * (1 + technologyAdoption[0] * 0.004)),
        carbon: Math.max(10, 150 - (protectedAreas[0] * 2) - (technologyAdoption[0] * 1.2) + (temperatureChange[0] * 15) + ((pollutionLevel[0] - 20) * 0.8))
      }
    ];
  };

  // Generate radar chart data for current scenario
  const generateRadarData = () => {
    return [
      {
        indicator: 'Fish Yield',
        current: (scenarioResults.projectedYield / 3) * 100, // Normalize to 0-100
        optimal: 90
      },
      {
        indicator: 'Biodiversity',
        current: scenarioResults.biodiversityIndex,
        optimal: 95
      },
      {
        indicator: 'Economics',
        current: scenarioResults.economicImpact,
        optimal: 80
      },
      {
        indicator: 'Low Carbon',
        current: Math.max(0, 100 - (scenarioResults.carbonFootprint / 2)), // Invert for "low carbon"
        optimal: 85
      },
      {
        indicator: 'Social Impact',
        current: scenarioResults.socialImpact,
        optimal: 85
      }
    ];
  };

  const predefinedScenarios = {
    'current': {
      name: 'Current Trajectory',
      description: 'Continuation of existing policies and trends',
      temperature: 1.5,
      quota: 75,
      pollution: 35,
      protection: 25,
      technology: 60
    },
    'optimistic': {
      name: 'Best Case Scenario',
      description: 'Aggressive conservation and technology adoption',
      temperature: 1.0,
      quota: 60,
      pollution: 20,
      protection: 45,
      technology: 85
    },
    'pessimistic': {
      name: 'Business as Usual',
      description: 'No policy changes, continued degradation',
      temperature: 2.5,
      quota: 90,
      pollution: 65,
      protection: 15,
      technology: 40
    },
    'balanced': {
      name: 'Balanced Approach',
      description: 'Moderate policies balancing economy and environment',
      temperature: 1.8,
      quota: 70,
      pollution: 30,
      protection: 35,
      technology: 70
    }
  };

  const loadScenario = (scenarioKey: string) => {
    const scenario = predefinedScenarios[scenarioKey as keyof typeof predefinedScenarios];
    if (scenario) {
      setTemperatureChange([scenario.temperature]);
      setFishingQuota([scenario.quota]);
      setPollutionLevel([scenario.pollution]);
      setProtectedAreas([scenario.protection]);
      setTechnologyAdoption([scenario.technology]);
      setSelectedScenario(scenarioKey);
    }
  };

  const resetToDefaults = () => {
    setTemperatureChange([1.5]);
    setFishingQuota([75]);
    setPollutionLevel([35]);
    setProtectedAreas([25]);
    setTechnologyAdoption([60]);
    setSelectedScenario('current');
  };

  const runSimulation = () => {
    setIsRunning(true);
    // Simulate processing time
    setTimeout(() => {
      setIsRunning(false);
    }, 2000);
  };

  return (
    <Layout
      user={user}
      currentPage="scenario-simulator"
      onNavigate={onNavigate}
      onLogout={onLogout}
      language={language}
    >
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center">
              <Settings className="h-8 w-8 text-[#003366] mr-3" />
              Policy Scenario Simulator
            </h1>
            <p className="text-gray-600 mt-1">
              Adjust policy parameters and see how they affect marine ecosystem indicators in real-time
            </p>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline" size="sm" onClick={resetToDefaults}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset
            </Button>
            <Button 
              size="sm" 
              className="bg-[#003366] hover:bg-[#004080]"
              onClick={runSimulation}
              disabled={isRunning}
            >
              {isRunning ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Running...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 mr-2" />
                  Run Simulation
                </>
              )}
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Parameter Controls */}
          <div className="lg:col-span-1 space-y-4">
            {/* Predefined Scenarios */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="h-5 w-5 mr-2 text-blue-600" />
                  Quick Scenarios
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Select value={selectedScenario} onValueChange={loadScenario}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(predefinedScenarios).map(([key, scenario]) => (
                      <SelectItem key={key} value={key}>
                        {scenario.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-gray-500 mt-2">
                  {predefinedScenarios[selectedScenario as keyof typeof predefinedScenarios]?.description}
                </p>
              </CardContent>
            </Card>

            {/* Environmental Parameters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Thermometer className="h-5 w-5 mr-2 text-orange-600" />
                  Environmental Factors
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Temperature Change: +{temperatureChange[0]}°C
                  </label>
                  <Slider
                    value={temperatureChange}
                    onValueChange={setTemperatureChange}
                    max={3}
                    min={0}
                    step={0.1}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Pollution Level: {pollutionLevel[0]}%
                  </label>
                  <Slider
                    value={pollutionLevel}
                    onValueChange={setPollutionLevel}
                    max={100}
                    min={0}
                    step={5}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Protected Areas: {protectedAreas[0]}%
                  </label>
                  <Slider
                    value={protectedAreas}
                    onValueChange={setProtectedAreas}
                    max={50}
                    min={5}
                    step={5}
                    className="w-full"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Policy Parameters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Fish className="h-5 w-5 mr-2 text-green-600" />
                  Policy Controls
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Fishing Quota: {fishingQuota[0]}%
                  </label>
                  <Slider
                    value={fishingQuota}
                    onValueChange={setFishingQuota}
                    max={100}
                    min={30}
                    step={5}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Technology Adoption: {technologyAdoption[0]}%
                  </label>
                  <Slider
                    value={technologyAdoption}
                    onValueChange={setTechnologyAdoption}
                    max={100}
                    min={20}
                    step={5}
                    className="w-full"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results Visualization */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Impact Indicators */}
            <Card>
              <CardHeader>
                <CardTitle>Current Scenario Impact</CardTitle>
                <CardDescription>Real-time indicators based on your parameter settings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <Fish className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-blue-900">
                      {scenarioResults.projectedYield.toFixed(1)}
                    </div>
                    <div className="text-xs text-blue-700">Fish Yield (MT)</div>
                  </div>
                  
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <Droplet className="h-6 w-6 text-green-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-green-900">
                      {scenarioResults.biodiversityIndex.toFixed(0)}
                    </div>
                    <div className="text-xs text-green-700">Biodiversity Index</div>
                  </div>
                  
                  <div className="text-center p-3 bg-purple-50 rounded-lg">
                    <DollarSign className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-purple-900">
                      {scenarioResults.economicImpact.toFixed(1)}
                    </div>
                    <div className="text-xs text-purple-700">Economic Impact (B₹)</div>
                  </div>
                  
                  <div className="text-center p-3 bg-orange-50 rounded-lg">
                    <Factory className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-orange-900">
                      {scenarioResults.carbonFootprint.toFixed(0)}
                    </div>
                    <div className="text-xs text-orange-700">Carbon Footprint (kt)</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Parameter Effects Comparison */}
            <Card>
              <CardHeader>
                <CardTitle>Parameter Impact Comparison</CardTitle>
                <CardDescription>See how changing key parameters affects different outcomes</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={generateParameterEffectsData()}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="parameter" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="fishYield" fill="#3b82f6" name="Fish Yield" />
                    <Bar dataKey="biodiversity" fill="#10b981" name="Biodiversity" />
                    <Bar dataKey="economics" fill="#8b5cf6" name="Economics" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Time Projection */}
            <Card>
              <CardHeader>
                <CardTitle>10-Year Projection</CardTitle>
                <CardDescription>How your current settings will affect outcomes over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={generateTimeSeriesData()}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="fishYield" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      name="Fish Yield"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="biodiversity" 
                      stroke="#10b981" 
                      strokeWidth={2}
                      name="Biodiversity"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="economics" 
                      stroke="#8b5cf6" 
                      strokeWidth={2}
                      name="Economics"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="carbon" 
                      stroke="#f97316" 
                      strokeWidth={2}
                      name="Carbon Footprint"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Overall Performance Radar */}
            <Card>
              <CardHeader>
                <CardTitle>Overall Performance Assessment</CardTitle>
                <CardDescription>Current scenario vs optimal targets across all indicators</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={generateRadarData()}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="indicator" />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} />
                    <Radar
                      name="Current Scenario"
                      dataKey="current"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      fillOpacity={0.3}
                    />
                    <Radar
                      name="Optimal Target"
                      dataKey="optimal"
                      stroke="#10b981"
                      fill="#10b981"
                      fillOpacity={0.1}
                    />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 pt-6 border-t">
          <Button variant="outline">
            <Save className="h-4 w-4 mr-2" />
            Save Scenario
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>
    </Layout>
  );
}