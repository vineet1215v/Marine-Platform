import React, { useState } from 'react';
import { Layout } from './Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  FileText, 
  Target,
  Users,
  Calendar,
  MapPin,
  AlertTriangle,
  CheckCircle,
  Clock,
  Plus,
  Edit,
  Trash2,
  Download,
  RefreshCw,
  Filter,
  Search,
  TrendingUp,
  Shield
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useTranslation } from '../utils/translations';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface ConservationPlansProps {
  user: any;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  language: 'en' | 'ml';
}

export function ConservationPlans({ user, onNavigate, onLogout, language }: ConservationPlansProps) {
  const t = useTranslation(language);
  const [newPlanOpen, setNewPlanOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [planForm, setPlanForm] = useState({
    title: '',
    species: '',
    location: '',
    priority: 'medium',
    startDate: '',
    endDate: '',
    budget: '',
    objectives: '',
    methods: '',
    stakeholders: '',
    expectedOutcomes: ''
  });

  const conservationPlans = [
    {
      id: 'CP001',
      title: 'Blue Whale Protection Initiative',
      species: 'Blue Whale (Balaenoptera musculus)',
      location: 'Arabian Sea Shipping Lanes',
      status: 'Active',
      priority: 'high',
      progress: 75,
      startDate: '2024-01-15',
      endDate: '2025-12-31',
      budget: '₹2.5 Crore',
      lead: 'Dr. Marine Sharma',
      stakeholders: ['Coast Guard', 'Shipping Ministry', 'Local Fishermen'],
      objectives: 'Reduce ship strikes on blue whales by implementing speed restrictions and route modifications in critical habitats',
      currentPhase: 'Implementation',
      nextMilestone: 'Install whale detection buoys - Due: Jan 15, 2025',
      achievements: ['Speed restriction zones established', 'Stakeholder training completed', '45% reduction in incidents']
    },
    {
      id: 'CP002',
      title: 'Coral Reef Restoration Program',
      species: 'Coral Reef Ecosystem',
      location: 'Lakshadweep Islands',
      status: 'Active',
      priority: 'high',
      progress: 45,
      startDate: '2024-03-01',
      endDate: '2026-02-28',
      budget: '₹4.2 Crore',
      lead: 'Prof. Coral Singh',
      stakeholders: ['Local Communities', 'Tourism Board', 'Research Institutes'],
      objectives: 'Restore 50 hectares of degraded coral reefs using advanced coral gardening and transplantation techniques',
      currentPhase: 'Site Preparation',
      nextMilestone: 'Complete nursery setup - Due: Jan 30, 2025',
      achievements: ['Site surveys completed', 'Community engagement program launched', '12 coral nurseries established']
    },
    {
      id: 'CP003',
      title: 'Sea Turtle Nesting Beach Protection',
      species: 'Olive Ridley Turtle (Lepidochelys olivacea)',
      location: 'Odisha Coastline',
      status: 'Active',
      priority: 'medium',
      progress: 60,
      startDate: '2023-11-01',
      endDate: '2025-10-31',
      budget: '₹1.8 Crore',
      lead: 'Dr. Turtle Nath',
      stakeholders: ['Forest Department', 'Local NGOs', 'Fishermen Associations'],
      objectives: 'Protect critical nesting beaches and increase hatchling survival rates through community-based conservation',
      currentPhase: 'Monitoring',
      nextMilestone: 'Nesting season assessment - Due: Feb 15, 2025',
      achievements: ['24/7 beach patrols established', '85% hatchling success rate', '200+ community volunteers trained']
    },
    {
      id: 'CP004',
      title: 'Dugong Habitat Conservation',
      species: 'Dugong (Dugong dugon)',
      location: 'Palk Bay and Gulf of Mannar',
      status: 'Planning',
      priority: 'high',
      progress: 25,
      startDate: '2024-06-01',
      endDate: '2027-05-31',
      budget: '₹3.1 Crore',
      lead: 'Dr. Seagrass Kumar',
      stakeholders: ['Marine Police', 'Fishermen', 'Tamil Nadu Forest Dept'],
      objectives: 'Conserve seagrass beds and establish dugong protection zones with community participation',
      currentPhase: 'Stakeholder Consultation',
      nextMilestone: 'Complete baseline surveys - Due: Mar 01, 2025',
      achievements: ['Initial habitat mapping completed', 'Stakeholder meetings conducted', 'Funding secured']
    },
    {
      id: 'CP005',
      title: 'Mangrove Ecosystem Restoration',
      species: 'Mangrove Ecosystem',
      location: 'Sundarbans and Coastal West Bengal',
      status: 'Completed',
      priority: 'medium',
      progress: 100,
      startDate: '2022-04-01',
      endDate: '2024-03-31',
      budget: '₹2.2 Crore',
      lead: 'Dr. Mangrove Das',
      stakeholders: ['State Forest Dept', 'Local Communities', 'Climate Ministry'],
      objectives: 'Restore 100 hectares of degraded mangrove forests and establish sustainable management practices',
      currentPhase: 'Completed',
      nextMilestone: 'Post-project monitoring ongoing',
      achievements: ['120 hectares restored', '85% survival rate', '500 families benefited', 'Carbon sequestration: 2000 tons']
    }
  ];

  const planStatistics = [
    { name: 'Active', value: 3, color: '#10b981' },
    { name: 'Planning', value: 1, color: '#f59e0b' },
    { name: 'Completed', value: 1, color: '#3b82f6' }
  ];

  const budgetData = [
    { month: 'Jan', allocated: 50, spent: 45 },
    { month: 'Feb', allocated: 75, spent: 68 },
    { month: 'Mar', allocated: 60, spent: 55 },
    { month: 'Apr', allocated: 80, spent: 72 },
    { month: 'May', allocated: 65, spent: 58 },
    { month: 'Jun', allocated: 70, spent: 65 }
  ];

  const handleSubmitPlan = () => {
    console.log('Submitting conservation plan:', planForm);
    setNewPlanOpen(false);
    // Reset form
    setPlanForm({
      title: '',
      species: '',
      location: '',
      priority: 'medium',
      startDate: '',
      endDate: '',
      budget: '',
      objectives: '',
      methods: '',
      stakeholders: '',
      expectedOutcomes: ''
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Planning': return 'bg-blue-100 text-blue-800';
      case 'Completed': return 'bg-purple-100 text-purple-800';
      case 'On Hold': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredPlans = conservationPlans.filter(plan => {
    const matchesSearch = plan.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         plan.species.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         plan.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || plan.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <Layout
      user={user}
      currentPage="conservation-plans"
      onNavigate={onNavigate}
      onLogout={onLogout}
      language={language}
    >
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center">
              <Target className="h-8 w-8 text-[#003366] mr-3" />
              Conservation Plans Management
            </h1>
            <p className="text-gray-600 mt-1">
              Plan, track, and manage conservation initiatives for marine species and habitats
            </p>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Dialog open={newPlanOpen} onOpenChange={setNewPlanOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="bg-[#003366] hover:bg-[#004080]">
                  <Plus className="h-4 w-4 mr-2" />
                  New Conservation Plan
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Create New Conservation Plan</DialogTitle>
                  <DialogDescription>
                    Design a comprehensive conservation strategy for marine species or habitats
                  </DialogDescription>
                </DialogHeader>
                <Tabs defaultValue="basic" className="space-y-4">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="basic">Basic Info</TabsTrigger>
                    <TabsTrigger value="details">Plan Details</TabsTrigger>
                    <TabsTrigger value="resources">Resources</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="basic" className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="title">Plan Title</Label>
                        <Input
                          id="title"
                          value={planForm.title}
                          onChange={(e) => setPlanForm({...planForm, title: e.target.value})}
                          placeholder="e.g., Blue Whale Protection Initiative"
                        />
                      </div>
                      <div>
                        <Label htmlFor="species">Target Species/Habitat</Label>
                        <Input
                          id="species"
                          value={planForm.species}
                          onChange={(e) => setPlanForm({...planForm, species: e.target.value})}
                          placeholder="e.g., Blue Whale (Balaenoptera musculus)"
                        />
                      </div>
                      <div>
                        <Label htmlFor="location">Location/Area</Label>
                        <Input
                          id="location"
                          value={planForm.location}
                          onChange={(e) => setPlanForm({...planForm, location: e.target.value})}
                          placeholder="e.g., Arabian Sea Shipping Lanes"
                        />
                      </div>
                      <div>
                        <Label htmlFor="priority">Priority Level</Label>
                        <Select value={planForm.priority} onValueChange={(value) => setPlanForm({...planForm, priority: value})}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">Low Priority</SelectItem>
                            <SelectItem value="medium">Medium Priority</SelectItem>
                            <SelectItem value="high">High Priority</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="startDate">Start Date</Label>
                        <Input
                          id="startDate"
                          type="date"
                          value={planForm.startDate}
                          onChange={(e) => setPlanForm({...planForm, startDate: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label htmlFor="endDate">End Date</Label>
                        <Input
                          id="endDate"
                          type="date"
                          value={planForm.endDate}
                          onChange={(e) => setPlanForm({...planForm, endDate: e.target.value})}
                        />
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="details" className="space-y-4">
                    <div>
                      <Label htmlFor="objectives">Conservation Objectives</Label>
                      <Textarea
                        id="objectives"
                        value={planForm.objectives}
                        onChange={(e) => setPlanForm({...planForm, objectives: e.target.value})}
                        placeholder="Describe the main goals and objectives of this conservation plan..."
                        rows={4}
                      />
                    </div>
                    <div>
                      <Label htmlFor="methods">Methods and Strategies</Label>
                      <Textarea
                        id="methods"
                        value={planForm.methods}
                        onChange={(e) => setPlanForm({...planForm, methods: e.target.value})}
                        placeholder="Detail the specific methods, techniques, and strategies to be employed..."
                        rows={4}
                      />
                    </div>
                    <div>
                      <Label htmlFor="expectedOutcomes">Expected Outcomes</Label>
                      <Textarea
                        id="expectedOutcomes"
                        value={planForm.expectedOutcomes}
                        onChange={(e) => setPlanForm({...planForm, expectedOutcomes: e.target.value})}
                        placeholder="Define measurable outcomes and success indicators..."
                        rows={3}
                      />
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="resources" className="space-y-4">
                    <div>
                      <Label htmlFor="budget">Estimated Budget</Label>
                      <Input
                        id="budget"
                        value={planForm.budget}
                        onChange={(e) => setPlanForm({...planForm, budget: e.target.value})}
                        placeholder="e.g., ₹2.5 Crore"
                      />
                    </div>
                    <div>
                      <Label htmlFor="stakeholders">Key Stakeholders</Label>
                      <Textarea
                        id="stakeholders"
                        value={planForm.stakeholders}
                        onChange={(e) => setPlanForm({...planForm, stakeholders: e.target.value})}
                        placeholder="List key stakeholders, partners, and collaborating organizations..."
                        rows={3}
                      />
                    </div>
                    <div className="flex space-x-3">
                      <Button variant="outline" className="flex-1">
                        Save as Draft
                      </Button>
                      <Button onClick={handleSubmitPlan} className="flex-1 bg-[#003366] hover:bg-[#004080]">
                        Create Plan
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Overview Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Plans</p>
                  <p className="text-2xl font-bold text-gray-900">5</p>
                </div>
                <Target className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Active Plans</p>
                  <p className="text-2xl font-bold text-gray-900">3</p>
                </div>
                <Shield className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Budget</p>
                  <p className="text-2xl font-bold text-gray-900">₹13.8Cr</p>
                </div>
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Success Rate</p>
                  <p className="text-2xl font-bold text-gray-900">92%</p>
                </div>
                <CheckCircle className="h-8 w-8 text-emerald-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Cards */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Plan Status Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={planStatistics}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    dataKey="value"
                  >
                    {planStatistics.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex justify-center space-x-4 mt-4 text-sm">
                {planStatistics.map((stat, index) => (
                  <div key={index} className="flex items-center">
                    <div 
                      className="w-3 h-3 rounded-full mr-2" 
                      style={{ backgroundColor: stat.color }}
                    ></div>
                    <span>{stat.name}: {stat.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Budget Allocation vs Spending</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={budgetData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="allocated" stroke="#003366" strokeWidth={2} name="Allocated (Lakhs)" />
                  <Line type="monotone" dataKey="spent" stroke="#10b981" strokeWidth={2} name="Spent (Lakhs)" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card>
          <CardHeader>
            <CardTitle>Filter Conservation Plans</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="search">Search Plans</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by title, species, or location..."
                    className="pl-10"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="status-filter">Status Filter</Label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Planning">Planning</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                    <SelectItem value="On Hold">On Hold</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button variant="outline" className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Export Plans
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Conservation Plans List */}
        <div className="grid gap-6">
          {filteredPlans.map((plan) => (
            <Card key={plan.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row justify-between space-y-4 lg:space-y-0">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-xl text-gray-900 mb-2">{plan.title}</h3>
                        <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                          <div><span className="font-medium">Species:</span> {plan.species}</div>
                          <div><span className="font-medium">Location:</span> {plan.location}</div>
                          <div><span className="font-medium">Duration:</span> {plan.startDate} to {plan.endDate}</div>
                          <div><span className="font-medium">Budget:</span> {plan.budget}</div>
                          <div><span className="font-medium">Lead:</span> {plan.lead}</div>
                          <div><span className="font-medium">Phase:</span> {plan.currentPhase}</div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${getPriorityColor(plan.priority)}`}
                        >
                          {plan.priority.toUpperCase()}
                        </Badge>
                        <Badge 
                          variant="secondary" 
                          className={`text-xs ${getStatusColor(plan.status)}`}
                        >
                          {plan.status}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <p className="text-gray-700">{plan.objectives}</p>
                      
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Progress</span>
                          <span>{plan.progress}%</span>
                        </div>
                        <Progress value={plan.progress} className="h-2" />
                      </div>
                      
                      <div className="bg-blue-50 p-3 rounded-lg">
                        <p className="text-sm text-blue-900">
                          <span className="font-medium">Next Milestone:</span> {plan.nextMilestone}
                        </p>
                      </div>
                      
                      <div>
                        <p className="text-sm font-medium text-gray-700 mb-2">Key Achievements:</p>
                        <div className="grid md:grid-cols-2 gap-2">
                          {plan.achievements.map((achievement, index) => (
                            <div key={index} className="flex items-center text-sm text-green-700">
                              <CheckCircle className="h-3 w-3 mr-2" />
                              {achievement}
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-sm font-medium text-gray-700 mb-1">Stakeholders:</p>
                        <div className="flex flex-wrap gap-2">
                          {plan.stakeholders.map((stakeholder, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {stakeholder}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col space-y-2 lg:ml-6 lg:w-32">
                    <Button variant="outline" size="sm" className="w-full">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" className="w-full">
                      <Download className="h-4 w-4 mr-2" />
                      Report
                    </Button>
                    <Button variant="outline" size="sm" className="w-full text-red-600 hover:text-red-700">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Archive
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredPlans.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No conservation plans found</h3>
              <p className="text-gray-500 mb-4">Try adjusting your search criteria or create a new conservation plan.</p>
              <Button onClick={() => setNewPlanOpen(true)} className="bg-[#003366] hover:bg-[#004080]">
                <Plus className="h-4 w-4 mr-2" />
                Create First Plan
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}