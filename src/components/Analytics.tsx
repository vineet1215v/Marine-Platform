import React, { useState } from 'react';
import { Layout } from './Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Progress } from "./ui/progress";
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  PieChart,
  Activity,
  Zap,
  Target,
  AlertTriangle,
  Download,
  RefreshCw,
  Calendar,
  Map
} from 'lucide-react';
import { useTranslation } from '../utils/translations';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ScatterChart,
  Scatter
} from 'recharts';

interface AnalyticsProps {
  user: any;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  language: 'en' | 'ml';
}

export function Analytics({ user, onNavigate, onLogout, language }: AnalyticsProps) {
  const t = useTranslation(language);
  const [timeRange, setTimeRange] = useState('6months');
  const [selectedMetric, setSelectedMetric] = useState('biodiversity');

  const kpiMetrics = [
    {
      title: 'Biodiversity Index',
      value: '8.42',
      change: '+12.3%',
      trend: 'up',
      description: 'Shannon Diversity Index across regions',
      icon: Activity,
      color: 'text-green-600'
    },
    {
      title: 'Species Discovery Rate',
      value: '15.7',
      change: '+8.1%',
      trend: 'up',
      description: 'New species per month',
      icon: TrendingUp,
      color: 'text-blue-600'
    },
    {
      title: 'Ecosystem Health Score',
      value: '72.5',
      change: '-3.2%',
      trend: 'down',
      description: 'Composite health indicator',
      icon: Target,
      color: 'text-orange-600'
    },
    {
      title: 'Conservation Priority',
      value: '23',
      change: '+5',
      trend: 'up',
      description: 'Species requiring immediate attention',
      icon: AlertTriangle,
      color: 'text-red-600'
    }
  ];

  const timeSeriesData = [
    { month: 'Jan', biodiversity: 8.1, temperature: 26.5, ph: 8.2, abundance: 245 },
    { month: 'Feb', biodiversity: 8.3, temperature: 27.1, ph: 8.1, abundance: 267 },
    { month: 'Mar', biodiversity: 8.0, temperature: 28.2, ph: 8.3, abundance: 298 },
    { month: 'Apr', biodiversity: 8.4, temperature: 29.5, ph: 8.2, abundance: 334 },
    { month: 'May', biodiversity: 8.6, temperature: 30.1, ph: 8.1, abundance: 356 },
    { month: 'Jun', biodiversity: 8.4, temperature: 29.8, ph: 8.2, abundance: 389 }
  ];

  const speciesDistribution = [
    { name: 'Fish', value: 45, count: 1205 },
    { name: 'Mollusks', value: 23, count: 615 },
    { name: 'Crustaceans', value: 18, count: 482 },
    { name: 'Cnidarians', value: 8, count: 214 },
    { name: 'Others', value: 6, count: 160 }
  ];

  const COLORS = ['#003366', '#0066cc', '#3399ff', '#66ccff', '#99ddff'];

  const correlationData = [
    { temperature: 26.5, biodiversity: 8.1, abundance: 245 },
    { temperature: 27.1, biodiversity: 8.3, abundance: 267 },
    { temperature: 28.2, biodiversity: 8.0, abundance: 298 },
    { temperature: 29.5, biodiversity: 8.4, abundance: 334 },
    { temperature: 30.1, biodiversity: 8.6, abundance: 356 },
    { temperature: 29.8, biodiversity: 8.4, abundance: 389 }
  ];

  const regionMetrics = [
    { region: 'Arabian Sea', score: 78, trend: 'stable', species: 432, threats: 'Low' },
    { region: 'Bay of Bengal', score: 71, trend: 'declining', species: 389, threats: 'Medium' },
    { region: 'Coastal Waters', score: 65, trend: 'improving', species: 567, threats: 'High' },
    { region: 'Deep Sea', score: 85, trend: 'stable', species: 234, threats: 'Low' }
  ];

  return (
    <Layout
      user={user}
      currentPage="analytics"
      onNavigate={onNavigate}
      onLogout={onLogout}
      language={language}
    >
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{t('analytics')}</h1>
            <p className="text-gray-600 mt-1">
              Advanced analytics and insights from marine data
            </p>
          </div>
          <div className="flex space-x-3">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1month">Last Month</SelectItem>
                <SelectItem value="3months">Last 3 Months</SelectItem>
                <SelectItem value="6months">Last 6 Months</SelectItem>
                <SelectItem value="1year">Last Year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              {t('refresh')}
            </Button>
            <Button size="sm" className="bg-[#003366] hover:bg-[#004080]">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpiMetrics.map((metric, index) => {
            const IconComponent = metric.icon;
            const TrendIcon = metric.trend === 'up' ? TrendingUp : TrendingDown;
            return (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-sm text-gray-600 mb-1">{metric.title}</p>
                      <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                      <div className="flex items-center mt-2">
                        <TrendIcon className={`h-4 w-4 mr-1 ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`} />
                        <span className={`text-sm ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                          {metric.change}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{metric.description}</p>
                    </div>
                    <div className={`p-3 rounded-full bg-gray-50 ${metric.color}`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Time Series Analysis */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-[#003366]" />
                Temporal Analysis
              </CardTitle>
              <CardDescription>Environmental and biodiversity trends over time</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs value={selectedMetric} onValueChange={setSelectedMetric} className="space-y-4">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="biodiversity">Biodiversity</TabsTrigger>
                  <TabsTrigger value="temperature">Temperature</TabsTrigger>
                  <TabsTrigger value="ph">pH Levels</TabsTrigger>
                  <TabsTrigger value="abundance">Abundance</TabsTrigger>
                </TabsList>
                
                <TabsContent value="biodiversity" className="space-y-4">
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={timeSeriesData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Area 
                        type="monotone" 
                        dataKey="biodiversity" 
                        stroke="#003366" 
                        fill="#003366" 
                        fillOpacity={0.3}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </TabsContent>
                
                <TabsContent value="temperature" className="space-y-4">
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={timeSeriesData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Line 
                        type="monotone" 
                        dataKey="temperature" 
                        stroke="#ff6b35" 
                        strokeWidth={3}
                        dot={{ r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </TabsContent>
                
                <TabsContent value="ph" className="space-y-4">
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={timeSeriesData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Line 
                        type="monotone" 
                        dataKey="ph" 
                        stroke="#10b981" 
                        strokeWidth={3}
                        dot={{ r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </TabsContent>
                
                <TabsContent value="abundance" className="space-y-4">
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={timeSeriesData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Bar dataKey="abundance" fill="#8b5cf6" />
                    </BarChart>
                  </ResponsiveContainer>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Species Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <PieChart className="h-5 w-5 mr-2 text-[#003366]" />
                Species Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <RechartsPieChart>
                  <Pie
                    dataKey="value"
                    data={speciesDistribution}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {speciesDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </RechartsPieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-4">
                {speciesDistribution.map((item, index) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div 
                        className="w-3 h-3 rounded-full mr-2" 
                        style={{ backgroundColor: COLORS[index] }}
                      />
                      <span className="text-sm">{item.name}</span>
                    </div>
                    <span className="text-sm text-gray-600">{item.count}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Regional Comparison */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Map className="h-5 w-5 mr-2 text-[#003366]" />
                Regional Health Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {regionMetrics.map((region) => (
                  <div key={region.region} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium">{region.region}</h4>
                      <Badge 
                        variant={region.trend === 'improving' ? 'default' : 
                                region.trend === 'stable' ? 'secondary' : 'destructive'}
                        className={
                          region.trend === 'improving' ? 'bg-green-100 text-green-800' :
                          region.trend === 'stable' ? 'bg-blue-100 text-blue-800' :
                          'bg-red-100 text-red-800'
                        }
                      >
                        {region.trend}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Health Score</span>
                        <span className="font-medium">{region.score}/100</span>
                      </div>
                      <Progress value={region.score} className="h-2" />
                      <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                        <div>Species: {region.species}</div>
                        <div>Threats: {region.threats}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Correlation Analysis */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Zap className="h-5 w-5 mr-2 text-[#003366]" />
                Environmental Correlations
              </CardTitle>
              <CardDescription>Temperature vs Biodiversity relationship</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <ScatterChart data={correlationData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="temperature" 
                    name="Temperature" 
                    unit="°C"
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis 
                    dataKey="biodiversity" 
                    name="Biodiversity" 
                    tick={{ fontSize: 12 }}
                  />
                  <Tooltip 
                    cursor={{ strokeDasharray: '3 3' }}
                    formatter={(value, name) => [value, name === 'biodiversity' ? 'Diversity Index' : 'Temperature']}
                  />
                  <Scatter 
                    dataKey="biodiversity" 
                    fill="#003366" 
                    r={6}
                  />
                </ScatterChart>
              </ResponsiveContainer>
              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">
                  <strong>Correlation Coefficient:</strong> 0.73 (Strong positive correlation)
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Higher temperatures show moderate correlation with increased biodiversity in coastal regions.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}