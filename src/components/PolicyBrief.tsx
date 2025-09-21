import React, { useState } from 'react';
import { Layout } from './Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";
import { 
  FileText,
  Download,
  Share2,
  Eye,
  Edit,
  Save,
  Calendar,
  Target,
  TrendingUp,
  AlertTriangle,
  Users,
  DollarSign,
  Globe,
  BarChart3,
  PieChart,
  Activity,
  Zap
} from 'lucide-react';
import { useTranslation } from '../utils/translations';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart as RechartsPieChart, Pie, Cell } from 'recharts';

interface PolicyBriefProps {
  user: any;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  language: 'en' | 'ml';
}

export function PolicyBrief({ user, onNavigate, onLogout, language }: PolicyBriefProps) {
  const t = useTranslation(language);
  const [briefTitle, setBriefTitle] = useState('Marine Conservation Policy Recommendations 2025');
  const [briefType, setBriefType] = useState('comprehensive');
  const [targetAudience, setTargetAudience] = useState('parliament');
  const [includeCharts, setIncludeCharts] = useState({
    yield: true,
    risk: true,
    species: false,
    economic: true,
    projection: true
  });
  
  const [executiveSummary, setExecutiveSummary] = useState(
    `India's marine fisheries sector faces unprecedented challenges from climate change, overfishing, and pollution. This policy brief presents evidence-based recommendations for sustainable marine resource management, based on comprehensive data analysis from the CMLRE Marine Data Backbone system.

Key findings indicate a 15% decline in fish stocks over the past decade, with coastal waters showing 85% overfishing risk. Immediate policy intervention is required to prevent ecosystem collapse and protect the livelihoods of 14 million people dependent on marine fisheries.

This brief recommends a three-tier approach: immediate quota restrictions, expanded marine protected areas, and accelerated adoption of sustainable fishing technologies.`
  );

  const [recommendations, setRecommendations] = useState([
    {
      priority: 'high',
      title: 'Implement Emergency Fishing Quotas',
      description: 'Reduce fishing quotas by 30% in coastal waters with >80% overfishing risk',
      timeline: '3 months',
      cost: '₹500 crores',
      impact: 'Prevent ecosystem collapse, restore fish populations'
    },
    {
      priority: 'high', 
      title: 'Expand Marine Protected Areas',
      description: 'Increase protected marine area coverage from 25% to 40% by 2026',
      timeline: '18 months',
      cost: '₹1,200 crores',
      impact: 'Enhance biodiversity, create fish nursery zones'
    },
    {
      priority: 'medium',
      title: 'Technology Adoption Program',
      description: 'Subsidize sustainable fishing technology adoption for 50,000 vessels',
      timeline: '2 years',
      cost: '₹800 crores',
      impact: 'Reduce bycatch by 40%, improve fuel efficiency'
    },
    {
      priority: 'medium',
      title: 'Pollution Control Measures',
      description: 'Strengthen marine pollution regulations and enforcement',
      timeline: '12 months',
      cost: '₹300 crores',
      impact: 'Reduce marine pollution by 25%, improve water quality'
    }
  ]);

  // Sample data for visualizations
  const yieldData = [
    { year: '2020', current: 2.4, projected: 2.4, sustainable: 2.8 },
    { year: '2021', current: 2.3, projected: 2.5, sustainable: 2.7 },
    { year: '2022', current: 2.1, projected: 2.6, sustainable: 2.6 },
    { year: '2023', current: 2.0, projected: 2.8, sustainable: 2.5 },
    { year: '2024', current: 1.9, projected: 3.0, sustainable: 2.4 }
  ];

  const riskData = [
    { region: 'Arabian Sea', risk: 68 },
    { region: 'Bay of Bengal', risk: 78 },
    { region: 'Coastal Waters', risk: 85 },
    { region: 'Deep Sea', risk: 42 }
  ];

  const economicData = [
    { category: 'Direct Employment', value: 14.5, color: '#003366' },
    { category: 'Processing Industry', value: 8.2, color: '#004080' },
    { category: 'Export Revenue', value: 45.2, color: '#0066cc' },
    { category: 'Indirect Benefits', value: 23.1, color: '#3399ff' }
  ];

  const getBriefPreview = () => {
    const date = new Date().toLocaleDateString();
    return `
# ${briefTitle}

**Prepared by:** Central Marine Living Resources and Ecology (CMLRE)  
**Date:** ${date}  
**Target Audience:** ${targetAudience}  

## Executive Summary

${executiveSummary}

## Key Recommendations

${recommendations.map((rec, index) => `
### ${index + 1}. ${rec.title} (${rec.priority.toUpperCase()} PRIORITY)

**Description:** ${rec.description}  
**Timeline:** ${rec.timeline}  
**Estimated Cost:** ${rec.cost}  
**Expected Impact:** ${rec.impact}  
`).join('')}

## Supporting Data

${includeCharts.yield ? '- Fisheries yield trends and projections\n' : ''}${includeCharts.risk ? '- Regional risk assessment\n' : ''}${includeCharts.species ? '- Species distribution analysis\n' : ''}${includeCharts.economic ? '- Economic impact assessment\n' : ''}${includeCharts.projection ? '- Future scenario projections\n' : ''}

## Implementation Roadmap

1. **Phase 1 (0-6 months):** Emergency measures and immediate interventions
2. **Phase 2 (6-18 months):** Medium-term policy implementation
3. **Phase 3 (18+ months):** Long-term sustainability programs

---
*Generated by CMLRE Marine Data Backbone Policy Intelligence System*
    `;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const addRecommendation = () => {
    setRecommendations([...recommendations, {
      priority: 'medium',
      title: 'New Recommendation',
      description: 'Description of the recommendation',
      timeline: '6 months',
      cost: '₹100 crores',
      impact: 'Expected positive impact'
    }]);
  };

  const updateRecommendation = (index: number, field: string, value: string) => {
    const updated = [...recommendations];
    updated[index] = { ...updated[index], [field]: value };
    setRecommendations(updated);
  };

  const removeRecommendation = (index: number) => {
    setRecommendations(recommendations.filter((_, i) => i !== index));
  };

  return (
    <Layout
      user={user}
      currentPage="policy-brief"
      onNavigate={onNavigate}
      onLogout={onLogout}
      language={language}
    >
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center">
              <FileText className="h-8 w-8 text-[#003366] mr-3" />
              Policy Brief Generator
            </h1>
            <p className="text-gray-600 mt-1">
              Create comprehensive policy documents with data-driven recommendations
            </p>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline" size="sm">
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </Button>
            <Button variant="outline" size="sm">
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button size="sm" className="bg-[#003366] hover:bg-[#004080]">
              <Download className="h-4 w-4 mr-2" />
              Generate PDF
            </Button>
          </div>
        </div>

        <Tabs defaultValue="setup" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="setup">Setup</TabsTrigger>
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
            <TabsTrigger value="data">Data & Charts</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>

          {/* Setup Tab */}
          <TabsContent value="setup" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Brief Configuration</CardTitle>
                  <CardDescription>Set up the basic parameters for your policy brief</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Brief Title</label>
                    <Input
                      value={briefTitle}
                      onChange={(e) => setBriefTitle(e.target.value)}
                      placeholder="Enter policy brief title"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Brief Type</label>
                    <Select value={briefType} onValueChange={setBriefType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="comprehensive">Comprehensive Analysis</SelectItem>
                        <SelectItem value="executive">Executive Summary</SelectItem>
                        <SelectItem value="technical">Technical Report</SelectItem>
                        <SelectItem value="emergency">Emergency Brief</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Target Audience</label>
                    <Select value={targetAudience} onValueChange={setTargetAudience}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="parliament">Parliament/Legislature</SelectItem>
                        <SelectItem value="ministry">Ministry Officials</SelectItem>
                        <SelectItem value="scientists">Scientific Community</SelectItem>
                        <SelectItem value="public">General Public</SelectItem>
                        <SelectItem value="international">International Bodies</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Template Options</CardTitle>
                  <CardDescription>Choose from pre-configured templates</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { id: 'conservation', title: 'Marine Conservation Policy', icon: Target },
                    { id: 'fisheries', title: 'Sustainable Fisheries Management', icon: Activity },
                    { id: 'climate', title: 'Climate Change Adaptation', icon: Globe },
                    { id: 'economic', title: 'Economic Impact Assessment', icon: DollarSign }
                  ].map((template) => {
                    const IconComponent = template.icon;
                    return (
                      <Button
                        key={template.id}
                        variant="outline"
                        className="w-full justify-start"
                      >
                        <IconComponent className="h-4 w-4 mr-2" />
                        {template.title}
                      </Button>
                    );
                  })}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Content Tab */}
          <TabsContent value="content" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Executive Summary</CardTitle>
                <CardDescription>Main overview and key findings of your policy brief</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={executiveSummary}
                  onChange={(e) => setExecutiveSummary(e.target.value)}
                  placeholder="Write your executive summary here..."
                  className="min-h-32"
                />
                <p className="text-sm text-gray-500 mt-2">
                  {executiveSummary.length} characters • Recommended: 500-1000 characters
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Recommendations Tab */}
          <TabsContent value="recommendations" className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">Policy Recommendations</h3>
              <Button onClick={addRecommendation} size="sm">
                <Target className="h-4 w-4 mr-2" />
                Add Recommendation
              </Button>
            </div>

            <div className="space-y-4">
              {recommendations.map((rec, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <Badge className={getPriorityColor(rec.priority)}>
                          {rec.priority.toUpperCase()} PRIORITY
                        </Badge>
                        <span className="text-sm text-gray-500">#{index + 1}</span>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeRecommendation(index)}
                        className="text-red-600 hover:text-red-700"
                      >
                        Remove
                      </Button>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Title</label>
                        <Input
                          value={rec.title}
                          onChange={(e) => updateRecommendation(index, 'title', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Priority</label>
                        <Select 
                          value={rec.priority} 
                          onValueChange={(value) => updateRecommendation(index, 'priority', value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="high">High</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="low">Low</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium mb-1">Description</label>
                        <Textarea
                          value={rec.description}
                          onChange={(e) => updateRecommendation(index, 'description', e.target.value)}
                          className="min-h-20"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Timeline</label>
                        <Input
                          value={rec.timeline}
                          onChange={(e) => updateRecommendation(index, 'timeline', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Estimated Cost</label>
                        <Input
                          value={rec.cost}
                          onChange={(e) => updateRecommendation(index, 'cost', e.target.value)}
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium mb-1">Expected Impact</label>
                        <Input
                          value={rec.impact}
                          onChange={(e) => updateRecommendation(index, 'impact', e.target.value)}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Data & Charts Tab */}
          <TabsContent value="data" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Include Charts and Visualizations</CardTitle>
                <CardDescription>Select which data visualizations to include in your brief</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { key: 'yield', label: 'Fisheries Yield Trends', icon: TrendingUp },
                    { key: 'risk', label: 'Regional Risk Assessment', icon: AlertTriangle },
                    { key: 'species', label: 'Species Distribution', icon: PieChart },
                    { key: 'economic', label: 'Economic Impact Data', icon: DollarSign },
                    { key: 'projection', label: 'Future Projections', icon: BarChart3 }
                  ].map((chart) => {
                    const IconComponent = chart.icon;
                    return (
                      <div key={chart.key} className="flex items-center space-x-3 p-3 border rounded-lg">
                        <Checkbox
                          checked={includeCharts[chart.key as keyof typeof includeCharts]}
                          onCheckedChange={(checked) => 
                            setIncludeCharts({...includeCharts, [chart.key]: checked})
                          }
                        />
                        <IconComponent className="h-4 w-4 text-gray-600" />
                        <label className="text-sm font-medium cursor-pointer flex-1">
                          {chart.label}
                        </label>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Chart Previews */}
            <div className="grid lg:grid-cols-2 gap-6">
              {includeCharts.yield && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Fisheries Yield Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={200}>
                      <LineChart data={yieldData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="year" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="current" stroke="#ef4444" name="Current" />
                        <Line type="monotone" dataKey="projected" stroke="#003366" name="With Policy" />
                        <Line type="monotone" dataKey="sustainable" stroke="#10b981" name="Sustainable" strokeDasharray="5 5" />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              )}

              {includeCharts.risk && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Regional Risk Assessment</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart data={riskData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="region" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="risk" fill="#f59e0b" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Preview Tab */}
          <TabsContent value="preview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Policy Brief Preview</CardTitle>
                <CardDescription>Preview of your generated policy brief document</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-50 p-6 rounded-lg max-h-96 overflow-y-auto">
                  <pre className="whitespace-pre-wrap text-sm leading-relaxed font-mono">
                    {getBriefPreview()}
                  </pre>
                </div>
                
                <div className="flex justify-between items-center mt-4 pt-4 border-t">
                  <div className="text-sm text-gray-600">
                    Document length: ~{Math.ceil(getBriefPreview().length / 500)} pages
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                    <Button size="sm" className="bg-[#003366] hover:bg-[#004080]">
                      <Download className="h-4 w-4 mr-2" />
                      Download PDF
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}