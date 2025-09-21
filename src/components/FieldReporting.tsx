import React, { useState } from 'react';
import { Layout } from './Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { 
  FileText, 
  MapPin, 
  Camera, 
  Upload,
  Calendar,
  Clock,
  Filter,
  Search,
  Eye,
  Edit,
  Trash2,
  Plus,
  Download,
  RefreshCw
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useTranslation } from '../utils/translations';

interface FieldReportingProps {
  user: any;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  language: 'en' | 'ml';
}

export function FieldReporting({ user, onNavigate, onLogout, language }: FieldReportingProps) {
  const t = useTranslation(language);
  const [newReportOpen, setNewReportOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [reportForm, setReportForm] = useState({
    location: '',
    species: '',
    observations: '',
    severity: 'medium',
    coordinates: '',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().split(' ')[0].slice(0, 5),
    weather: '',
    temperature: '',
    visibility: 'good'
  });

  const fieldReports = [
    {
      id: 'FR001',
      location: 'Kochi Marine Sanctuary',
      species: 'Bottlenose Dolphin',
      date: '2024-12-20',
      time: '14:30',
      reporter: user?.email || 'conservationist@cmlre.gov.in',
      status: 'Under Review',
      severity: 'medium',
      coordinates: '9.9312° N, 76.2673° E',
      observations: 'Pod of 8-10 dolphins observed feeding near the sanctuary boundary. Normal behavior patterns observed. Water quality appears good.',
      photos: 3,
      weather: 'Sunny, light breeze',
      temperature: '28°C',
      visibility: 'Excellent (>50m)'
    },
    {
      id: 'FR002',
      location: 'Mangalore Beach',
      species: 'Olive Ridley Turtle',
      date: '2024-12-19',
      time: '06:15',
      reporter: user?.email || 'conservationist@cmlre.gov.in',
      status: 'Action Required',
      severity: 'high',
      coordinates: '12.9141° N, 74.8560° E',
      observations: 'Injured turtle found on beach with fishing net wrapped around flippers. Appears to be recent injury. Turtle rescued and transferred to rehabilitation center.',
      photos: 5,
      weather: 'Overcast, calm seas',
      temperature: '26°C',
      visibility: 'Good (20-50m)'
    },
    {
      id: 'FR003',
      location: 'Lakshadweep Coral Reef',
      species: 'Reef Ecosystem',
      date: '2024-12-18',
      time: '10:45',
      reporter: user?.email || 'conservationist@cmlre.gov.in',
      status: 'Completed',
      severity: 'low',
      coordinates: '10.5667° N, 72.6417° E',
      observations: 'Regular monitoring dive completed. Coral health assessment shows 85% live coral coverage. No signs of bleaching. Fish populations appear stable.',
      photos: 12,
      weather: 'Clear, moderate swell',
      temperature: '29°C',
      visibility: 'Excellent (>50m)'
    },
    {
      id: 'FR004',
      location: 'Goa Coastline',
      species: 'Whale Shark',
      date: '2024-12-17',
      time: '16:20',
      reporter: user?.email || 'conservationist@cmlre.gov.in',
      status: 'Verified',
      severity: 'low',
      coordinates: '15.2993° N, 74.1240° E',
      observations: 'Juvenile whale shark (approx. 4m) spotted during routine patrol. Animal appeared healthy and undisturbed. Maintained safe distance as per guidelines.',
      photos: 2,
      weather: 'Partly cloudy, calm',
      temperature: '27°C',
      visibility: 'Good (20-50m)'
    },
    {
      id: 'FR005',
      location: 'Andaman Islands',
      species: 'Manta Ray',
      date: '2024-12-16',
      time: '08:30',
      reporter: user?.email || 'conservationist@cmlre.gov.in',
      status: 'Under Review',
      severity: 'medium',
      coordinates: '11.7401° N, 92.6586° E',
      observations: 'Large manta ray aggregation observed at cleaning station. Counted approximately 15-20 individuals. Some showed signs of fishing line scars.',
      photos: 8,
      weather: 'Clear, light winds',
      temperature: '30°C',
      visibility: 'Excellent (>50m)'
    }
  ];

  const handleSubmitReport = () => {
    console.log('Submitting field report:', reportForm);
    setNewReportOpen(false);
    // Reset form
    setReportForm({
      location: '',
      species: '',
      observations: '',
      severity: 'medium',
      coordinates: '',
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().split(' ')[0].slice(0, 5),
      weather: '',
      temperature: '',
      visibility: 'good'
    });
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'Under Review': return 'bg-blue-100 text-blue-800';
      case 'Action Required': return 'bg-red-100 text-red-800';
      case 'Verified': return 'bg-emerald-100 text-emerald-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredReports = fieldReports.filter(report => {
    const matchesSearch = report.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.species.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.observations.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || report.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <Layout
      user={user}
      currentPage="field-reporting"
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
              Field Reporting System
            </h1>
            <p className="text-gray-600 mt-1">
              Document marine wildlife observations, environmental conditions, and conservation activities
            </p>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Dialog open={newReportOpen} onOpenChange={setNewReportOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="bg-[#003366] hover:bg-[#004080]">
                  <Plus className="h-4 w-4 mr-2" />
                  New Field Report
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Submit New Field Report</DialogTitle>
                  <DialogDescription>
                    Document your marine wildlife observations and environmental data for scientific analysis
                  </DialogDescription>
                </DialogHeader>
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Basic Information */}
                  <div className="space-y-4">
                    <h4 className="font-semibold">Basic Information</h4>
                    <div>
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={reportForm.location}
                        onChange={(e) => setReportForm({...reportForm, location: e.target.value})}
                        placeholder="e.g., Kochi Marine Sanctuary"
                      />
                    </div>
                    <div>
                      <Label htmlFor="species">Species/Subject</Label>
                      <Select value={reportForm.species} onValueChange={(value) => setReportForm({...reportForm, species: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select species" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="dolphin">Dolphin</SelectItem>
                          <SelectItem value="whale">Whale</SelectItem>
                          <SelectItem value="turtle">Sea Turtle</SelectItem>
                          <SelectItem value="shark">Shark</SelectItem>
                          <SelectItem value="ray">Ray/Manta Ray</SelectItem>
                          <SelectItem value="coral">Coral Reef</SelectItem>
                          <SelectItem value="seabird">Seabird</SelectItem>
                          <SelectItem value="fish">Fish Species</SelectItem>
                          <SelectItem value="pollution">Pollution Incident</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="date">Date</Label>
                        <Input
                          id="date"
                          type="date"
                          value={reportForm.date}
                          onChange={(e) => setReportForm({...reportForm, date: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label htmlFor="time">Time</Label>
                        <Input
                          id="time"
                          type="time"
                          value={reportForm.time}
                          onChange={(e) => setReportForm({...reportForm, time: e.target.value})}
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="coordinates">GPS Coordinates</Label>
                      <Input
                        id="coordinates"
                        value={reportForm.coordinates}
                        onChange={(e) => setReportForm({...reportForm, coordinates: e.target.value})}
                        placeholder="e.g., 9.9312° N, 76.2673° E"
                      />
                    </div>
                    <div>
                      <Label htmlFor="severity">Priority Level</Label>
                      <Select value={reportForm.severity} onValueChange={(value) => setReportForm({...reportForm, severity: value})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low - Routine Observation</SelectItem>
                          <SelectItem value="medium">Medium - Notable Event</SelectItem>
                          <SelectItem value="high">High - Urgent Action Required</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Environmental Conditions */}
                  <div className="space-y-4">
                    <h4 className="font-semibold">Environmental Conditions</h4>
                    <div>
                      <Label htmlFor="weather">Weather Conditions</Label>
                      <Input
                        id="weather"
                        value={reportForm.weather}
                        onChange={(e) => setReportForm({...reportForm, weather: e.target.value})}
                        placeholder="e.g., Sunny, light breeze, calm seas"
                      />
                    </div>
                    <div>
                      <Label htmlFor="temperature">Water Temperature</Label>
                      <Input
                        id="temperature"
                        value={reportForm.temperature}
                        onChange={(e) => setReportForm({...reportForm, temperature: e.target.value})}
                        placeholder="e.g., 28°C"
                      />
                    </div>
                    <div>
                      <Label htmlFor="visibility">Underwater Visibility</Label>
                      <Select value={reportForm.visibility} onValueChange={(value) => setReportForm({...reportForm, visibility: value})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="poor">Poor (&lt;10m)</SelectItem>
                          <SelectItem value="fair">Fair (10-20m)</SelectItem>
                          <SelectItem value="good">Good (20-50m)</SelectItem>
                          <SelectItem value="excellent">Excellent (&gt;50m)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Photo/Video Documentation</Label>
                      <Button variant="outline" className="w-full">
                        <Camera className="h-4 w-4 mr-2" />
                        Upload Media Files
                      </Button>
                      <Button variant="outline" className="w-full">
                        <Upload className="h-4 w-4 mr-2" />
                        Upload Additional Documents
                      </Button>
                    </div>
                  </div>

                  {/* Observations */}
                  <div className="md:col-span-2 space-y-4">
                    <h4 className="font-semibold">Detailed Observations</h4>
                    <div>
                      <Label htmlFor="observations">Description</Label>
                      <Textarea
                        id="observations"
                        value={reportForm.observations}
                        onChange={(e) => setReportForm({...reportForm, observations: e.target.value})}
                        placeholder="Provide detailed observations including behavior, numbers, condition, interactions, and any concerns..."
                        rows={6}
                      />
                    </div>
                    <div className="flex space-x-3">
                      <Button variant="outline" className="flex-1">
                        Save as Draft
                      </Button>
                      <Button onClick={handleSubmitReport} className="flex-1 bg-[#003366] hover:bg-[#004080]">
                        Submit Report
                      </Button>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Filters and Search */}
        <Card>
          <CardHeader>
            <CardTitle>Filter Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="search">Search Reports</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by location, species, or observations..."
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
                    <SelectItem value="Under Review">Under Review</SelectItem>
                    <SelectItem value="Action Required">Action Required</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                    <SelectItem value="Verified">Verified</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button variant="outline" className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Export Reports
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reports List */}
        <div className="grid gap-4">
          {filteredReports.map((report) => (
            <Card key={report.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-lg text-gray-900">{report.species} - {report.location}</h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                          <span className="flex items-center">
                            <Calendar className="h-3 w-3 mr-1" />
                            {report.date}
                          </span>
                          <span className="flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {report.time}
                          </span>
                          <span className="flex items-center">
                            <MapPin className="h-3 w-3 mr-1" />
                            {report.coordinates}
                          </span>
                          <span className="flex items-center">
                            <Camera className="h-3 w-3 mr-1" />
                            {report.photos} photos
                          </span>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${getSeverityColor(report.severity)}`}
                        >
                          {report.severity.toUpperCase()}
                        </Badge>
                        <Badge 
                          variant="secondary" 
                          className={`text-xs ${getStatusColor(report.status)}`}
                        >
                          {report.status}
                        </Badge>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 mb-3">{report.observations}</p>
                    
                    <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
                      <div>
                        <span className="font-medium">Weather:</span> {report.weather}
                      </div>
                      <div>
                        <span className="font-medium">Temperature:</span> {report.temperature}
                      </div>
                      <div>
                        <span className="font-medium">Visibility:</span> {report.visibility}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2 lg:ml-6">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      View
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredReports.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No reports found</h3>
              <p className="text-gray-500 mb-4">Try adjusting your search criteria or create a new field report.</p>
              <Button onClick={() => setNewReportOpen(true)} className="bg-[#003366] hover:bg-[#004080]">
                <Plus className="h-4 w-4 mr-2" />
                Create First Report
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}