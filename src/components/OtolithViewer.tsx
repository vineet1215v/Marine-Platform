import React, { useState } from 'react';
import { Layout } from './Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Progress } from "./ui/progress";
import { Slider } from "./ui/slider";
import { 
  Image as ImageIcon,
  ZoomIn,
  ZoomOut,
  RotateCw,
  RotateCcw,
  Move,
  Ruler,
  Target,
  Upload,
  Download,
  Search,
  Filter,
  Grid,
  List,
  Eye,
  Brain,
  Database,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useTranslation } from '../utils/translations';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface OtolithViewerProps {
  user: any;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  language: 'en' | 'ml';
}

export function OtolithViewer({ user, onNavigate, onLogout, language }: OtolithViewerProps) {
  const t = useTranslation(language);
  const [selectedImage, setSelectedImage] = useState<any>(null);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterSpecies, setFilterSpecies] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showMeasurements, setShowMeasurements] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const otolithSamples = [
    {
      id: 'OTO001',
      filename: 'pomfret_adult_001.jpg',
      species: 'Pomfret',
      scientificName: 'Pampus argenteus',
      confidence: 0.94,
      length: 12.4,
      width: 8.7,
      area: 87.2,
      perimeter: 34.5,
      location: 'Arabian Sea',
      depth: '45m',
      date: '2024-12-15',
      ageGroup: 'Adult',
      status: 'Verified'
    },
    {
      id: 'OTO002',
      filename: 'mackerel_juvenile_002.jpg',
      species: 'Mackerel',
      scientificName: 'Rastrelliger kanagurta',
      confidence: 0.89,
      length: 8.2,
      width: 5.6,
      area: 35.8,
      perimeter: 22.1,
      location: 'Bay of Bengal',
      depth: '25m',
      date: '2024-12-14',
      ageGroup: 'Juvenile',
      status: 'Pending Review'
    },
    {
      id: 'OTO003',
      filename: 'sardine_adult_003.jpg',
      species: 'Sardine',
      scientificName: 'Sardinella longiceps',
      confidence: 0.92,
      length: 6.8,
      width: 4.2,
      area: 22.4,
      perimeter: 18.3,
      location: 'Coastal Waters',
      depth: '15m',
      date: '2024-12-13',
      ageGroup: 'Adult',
      status: 'Verified'
    },
    {
      id: 'OTO004',
      filename: 'tuna_adult_004.jpg',
      species: 'Tuna',
      scientificName: 'Thunnus albacares',
      confidence: 0.87,
      length: 18.6,
      width: 12.3,
      area: 156.7,
      perimeter: 48.9,
      location: 'Arabian Sea',
      depth: '120m',
      date: '2024-12-12',
      ageGroup: 'Adult',
      status: 'Verified'
    },
    {
      id: 'OTO005',
      filename: 'kingfish_subadult_005.jpg',
      species: 'Kingfish',
      scientificName: 'Scomberomorus commerson',
      confidence: 0.91,
      length: 15.2,
      width: 9.8,
      area: 112.3,
      perimeter: 41.2,
      location: 'Bay of Bengal',
      depth: '80m',
      date: '2024-12-11',
      ageGroup: 'Sub-adult',
      status: 'Verified'
    },
    {
      id: 'OTO006',
      filename: 'anchovy_adult_006.jpg',
      species: 'Anchovy',
      scientificName: 'Stolephorus commersonnii',
      confidence: 0.88,
      length: 4.5,
      width: 2.8,
      area: 9.8,
      perimeter: 12.6,
      location: 'Coastal Waters',
      depth: '8m',
      date: '2024-12-10',
      ageGroup: 'Adult',
      status: 'Pending Review'
    }
  ];

  const filteredSamples = otolithSamples.filter(sample => {
    const matchesSearch = sample.species.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         sample.scientificName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecies = filterSpecies === 'all' || sample.species === filterSpecies;
    return matchesSearch && matchesSpecies;
  });

  const uniqueSpecies = [...new Set(otolithSamples.map(sample => sample.species))];

  const handleImageSelect = (sample: any, index: number) => {
    setSelectedImage(sample);
    setCurrentImageIndex(index);
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    const newIndex = direction === 'prev' 
      ? (currentImageIndex - 1 + filteredSamples.length) % filteredSamples.length
      : (currentImageIndex + 1) % filteredSamples.length;
    setCurrentImageIndex(newIndex);
    setSelectedImage(filteredSamples[newIndex]);
  };

  const OtolithCard = ({ sample, index }: { sample: any; index: number }) => (
    <Card 
      className="hover:shadow-md transition-shadow cursor-pointer"
      onClick={() => handleImageSelect(sample, index)}
    >
      <CardContent className="p-4">
        <div className="aspect-square bg-gray-100 rounded-lg mb-3 flex items-center justify-center">
          <ImageIcon className="h-12 w-12 text-gray-400" />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-medium text-sm">{sample.species}</h4>
              <p className="text-xs text-gray-600 italic">{sample.scientificName}</p>
            </div>
            <Badge 
              variant={sample.status === 'Verified' ? 'default' : 'secondary'}
              className={sample.status === 'Verified' ? 'bg-green-100 text-green-800' : ''}
            >
              {sample.confidence * 100}%
            </Badge>
          </div>
          <div className="text-xs text-gray-600">
            <p>Length: {sample.length}mm</p>
            <p>Location: {sample.location}</p>
            <p>Date: {sample.date}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <Layout
      user={user}
      currentPage="otolith-viewer"
      onNavigate={onNavigate}
      onLogout={onLogout}
      language={language}
    >
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{t('otolith_viewer')}</h1>
            <p className="text-gray-600 mt-1">
              Analyze and classify otolith images with AI-powered species identification
            </p>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline" size="sm">
              <Upload className="h-4 w-4 mr-2" />
              Upload Images
            </Button>
            <Button size="sm" className="bg-[#003366] hover:bg-[#004080]">
              <Brain className="h-4 w-4 mr-2" />
              Batch Analysis
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Image Gallery */}
          <div className="lg:col-span-1 space-y-4">
            {/* Search and Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Image Library</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search species..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select value={filterSpecies} onValueChange={setFilterSpecies}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filter by species" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Species</SelectItem>
                    {uniqueSpecies.map(species => (
                      <SelectItem key={species} value={species}>{species}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div className="flex space-x-2">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Sample Grid */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {filteredSamples.map((sample, index) => (
                <OtolithCard key={sample.id} sample={sample} index={index} />
              ))}
            </div>
          </div>

          {/* Main Viewer */}
          <div className="lg:col-span-2 space-y-4">
            {selectedImage ? (
              <>
                {/* Image Viewer */}
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle className="flex items-center">
                        <ImageIcon className="h-5 w-5 mr-2 text-[#003366]" />
                        {selectedImage.filename}
                      </CardTitle>
                      <div className="flex space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => navigateImage('prev')}
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => navigateImage('next')}
                        >
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {/* Image Display Area */}
                    <div className="relative bg-gray-100 rounded-lg h-96 flex items-center justify-center mb-4">
                      <div className="text-center">
                        <ImageIcon className="h-24 w-24 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600">Otolith Image Viewer</p>
                        <p className="text-sm text-gray-500">Zoom: {zoomLevel}%</p>
                      </div>
                      
                      {/* Image Controls Overlay */}
                      <div className="absolute top-4 right-4 flex space-x-2">
                        <Button size="sm" variant="outline" className="bg-white/80">
                          <ZoomIn className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="bg-white/80">
                          <ZoomOut className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="bg-white/80">
                          <RotateCw className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="bg-white/80">
                          <Ruler className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Zoom Control */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Zoom Level: {zoomLevel}%</label>
                      <Slider
                        value={[zoomLevel]}
                        onValueChange={(value) => setZoomLevel(value[0])}
                        max={500}
                        min={25}
                        step={25}
                        className="w-full"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Analysis Panel */}
                <div className="grid md:grid-cols-2 gap-4">
                  {/* Species Classification */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Brain className="h-5 w-5 mr-2 text-[#003366]" />
                        AI Classification
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="font-medium">{selectedImage.species}</h4>
                          <p className="text-sm text-gray-600 italic">{selectedImage.scientificName}</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800">
                          {(selectedImage.confidence * 100).toFixed(1)}%
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Confidence Score</span>
                          <span>{(selectedImage.confidence * 100).toFixed(1)}%</span>
                        </div>
                        <Progress value={selectedImage.confidence * 100} className="h-2" />
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Age Group</span>
                          <span className="font-medium">{selectedImage.ageGroup}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Status</span>
                          <Badge variant={selectedImage.status === 'Verified' ? 'default' : 'secondary'}>
                            {selectedImage.status}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Morphometric Data */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Ruler className="h-5 w-5 mr-2 text-[#003366]" />
                        Measurements
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Length</p>
                          <p className="font-medium">{selectedImage.length} mm</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Width</p>
                          <p className="font-medium">{selectedImage.width} mm</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Area</p>
                          <p className="font-medium">{selectedImage.area} mm²</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Perimeter</p>
                          <p className="font-medium">{selectedImage.perimeter} mm</p>
                        </div>
                      </div>
                      <div className="pt-3 border-t space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Location</span>
                          <span className="font-medium">{selectedImage.location}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Depth</span>
                          <span className="font-medium">{selectedImage.depth}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Collection Date</span>
                          <span className="font-medium">{selectedImage.date}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <ImageIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Image Selected</h3>
                  <p className="text-gray-600">
                    Select an otolith image from the library to view detailed analysis and measurements
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}