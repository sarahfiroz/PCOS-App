import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Star, Calendar, Video, Phone, Filter, Globe, ChevronDown, Navigation, Clock, TestTube, Stethoscope, Pill, ShoppingCart, Package, Plus, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Checkbox } from './ui/checkbox';

interface DoctorPanelProps {
  userData: any;
}

export function DoctorPanel({ userData }: DoctorPanelProps) {
  const [activeTab, setActiveTab] = useState<'find' | 'appointments' | 'lab-locator' | 'prescriptions'>('find');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(userData?.region || 'de');
  const [showFilters, setShowFilters] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedPrescription, setSelectedPrescription] = useState<any>(null);
  const [selectedSupplements, setSelectedSupplements] = useState<string[]>([]);

  const countries = [
    { id: 'global', name: 'Global', flag: '🌍' },
    { id: 'de', name: 'Germany', flag: '🇩🇪' },
    { id: 'us', name: 'United States', flag: '🇺🇸' },
    { id: 'uk', name: 'United Kingdom', flag: '🇬🇧' },
    { id: 'pk', name: 'Pakistan', flag: '🇵🇰' },
    { id: 'in', name: 'India', flag: '🇮🇳' },
    { id: 'ca', name: 'Canada', flag: '🇨🇦' },
    { id: 'au', name: 'Australia', flag: '🇦🇺' },
    { id: 'fr', name: 'France', flag: '🇫🇷' },
  ];

  const userCurrency = userData?.currency || 'EUR';
  const exchangeRates: Record<string, number> = {
    'USD': 0.85, 'EUR': 1, 'GBP': 1.15, 'PKR': 0.0032,
    'INR': 0.011, 'CAD': 0.63, 'AUD': 0.58, 'FR': 1
  };

  const convertCurrency = (amount: number, fromCurrency: string) => {
    const baseAmount = amount / (exchangeRates[fromCurrency] || 1);
    const convertedAmount = baseAmount * (exchangeRates[userCurrency] || 1);
    return Math.round(convertedAmount);
  };

  // Mock prescriptions data
  const mockPrescriptions = [
    {
      id: 1,
      medication: 'Berberine Phytosome',
      dosage: '500mg',
      frequency: 'Twice daily with meals',
      duration: '3 months',
      doctor: 'Dr. Sarah Mueller',
      prescribedDate: '2024-01-15',
      status: 'Active',
      instructions: 'Take with food to improve absorption. Monitor blood glucose levels.',
      pcosRating: 5,
      primaryUse: 'Insulin resistance & blood sugar control',
      suggestedSupplements: [
        {
          name: 'Inositol (Myo-inositol)',
          reason: 'Synergistic effect for insulin sensitivity',
          dosage: '2000mg daily',
          timing: 'Between meals',
          estimatedPrice: 25
        },
        {
          name: 'Omega-3 Fish Oil',
          reason: 'Reduces inflammation, complements metabolic benefits',
          dosage: '1000mg daily',
          timing: 'With Berberine',
          estimatedPrice: 18
        },
        {
          name: 'Vitamin D3',
          reason: 'Often deficient in PCOS, supports hormone balance',
          dosage: '2000 IU daily',
          timing: 'Morning with food',
          estimatedPrice: 12
        }
      ]
    },
    {
      id: 2,
      medication: 'Metformin',
      dosage: '850mg',
      frequency: 'Twice daily',
      duration: '6 months',
      doctor: 'Dr. Sarah Mueller',
      prescribedDate: '2024-01-10',
      status: 'Active',
      instructions: 'Start with once daily for first week, then increase to twice daily.',
      pcosRating: 4,
      primaryUse: 'Insulin resistance treatment',
      suggestedSupplements: [
        {
          name: 'B-Complex Vitamin',
          reason: 'Metformin can deplete B12, especially important for PCOS',
          dosage: '100mg daily',
          timing: 'Morning',
          estimatedPrice: 15
        },
        {
          name: 'Probiotics',
          reason: 'Support gut health affected by Metformin',
          dosage: '50 billion CFU',
          timing: '2 hours after medication',
          estimatedPrice: 35
        }
      ]
    },
    {
      id: 3,
      medication: 'Spironolactone',
      dosage: '100mg',
      frequency: 'Once daily',
      duration: '6 months',
      doctor: 'Dr. Michael Schmidt',
      prescribedDate: '2024-01-05',
      status: 'Active',
      instructions: 'Take with food. Monitor potassium levels monthly.',
      pcosRating: 4,
      primaryUse: 'Hirsutism & hormonal acne',
      suggestedSupplements: [
        {
          name: 'Spearmint Tea Extract',
          reason: 'Natural anti-androgen effects, complements treatment',
          dosage: '900mg daily',
          timing: 'Between meals',
          estimatedPrice: 22
        },
        {
          name: 'Zinc',
          reason: 'Supports skin health and hormone balance',
          dosage: '30mg daily',
          timing: 'Evening with food',
          estimatedPrice: 10
        }
      ]
    }
  ];

  const mockDoctors = [
    {
      id: 1,
      name: 'Dr. Sarah Mueller',
      specialty: 'Gynecologist & PCOS Specialist',
      rating: 4.9,
      reviews: 234,
      experience: '15 years',
      location: 'Berlin, Germany',
      country: 'de',
      originalFee: 120,
      originalCurrency: 'EUR',
      languages: ['German', 'English'],
      availability: 'Available Today',
      consultationType: ['In-person', 'Video Call'],
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face'
    },
    {
      id: 2,
      name: 'Dr. Michael Schmidt',
      specialty: 'Endocrinologist',
      rating: 4.8,
      reviews: 187,
      experience: '12 years',
      location: 'Munich, Germany',
      country: 'de',
      originalFee: 100,
      originalCurrency: 'EUR',
      languages: ['German', 'English'],
      availability: 'Available Tomorrow',
      consultationType: ['In-person', 'Video Call'],
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face'
    },
    {
      id: 3,
      name: 'Dr. Ayesha Khan',
      specialty: 'PCOS & Fertility Specialist',
      rating: 4.9,
      reviews: 312,
      experience: '18 years',
      location: 'Karachi, Pakistan',
      country: 'pk',
      originalFee: 15000,
      originalCurrency: 'PKR',
      languages: ['Urdu', 'English'],
      availability: 'Available Today',
      consultationType: ['Video Call', 'Phone'],
      image: 'https://images.unsplash.com/photo-1594824506945-9d8f3f1e5a86?w=400&h=400&fit=crop&crop=face'
    },
    {
      id: 4,
      name: 'Dr. Jennifer Williams',
      specialty: 'Reproductive Endocrinologist',
      rating: 4.7,
      reviews: 156,
      experience: '10 years',
      location: 'New York, USA',
      country: 'us',
      originalFee: 200,
      originalCurrency: 'USD',
      languages: ['English', 'Spanish'],
      availability: 'Available in 2 days',
      consultationType: ['Video Call', 'In-person'],
      image: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=400&h=400&fit=crop&crop=face'
    }
  ];

  const mockLabs = [
    {
      id: 1,
      name: 'LabCorp Berlin',
      address: 'Alexanderplatz 1, 10178 Berlin',
      distance: '0.8 km',
      rating: 4.6,
      waitTime: '15-25 min',
      tests: ['Hormone Panel', 'Blood Sugar', 'Thyroid'],
      openHours: '7:00 AM - 7:00 PM',
      phone: '+49 30 12345678'
    },
    {
      id: 2,
      name: 'Synlab Diagnostic Center',
      address: 'Potsdamer Str. 45, 10785 Berlin',
      distance: '1.2 km',
      rating: 4.4,
      waitTime: '20-30 min',
      tests: ['PCOS Panel', 'Insulin Test', 'Lipid Profile'],
      openHours: '6:30 AM - 8:00 PM',
      phone: '+49 30 87654321'
    },
    {
      id: 3,
      name: 'MVZ Laboratory',
      address: 'Friedrichstr. 123, 10117 Berlin',
      distance: '2.1 km',
      rating: 4.8,
      waitTime: '10-20 min',
      tests: ['Complete PCOS Workup', 'AMH Test', 'Glucose Tolerance'],
      openHours: '7:30 AM - 6:30 PM',
      phone: '+49 30 55555555'
    }
  ];

  const filteredDoctors = mockDoctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCountry = selectedCountry === 'global' || doctor.country === selectedCountry;
    return matchesSearch && matchesCountry;
  });

  const handleOrderPrescription = (prescription: any) => {
    setSelectedPrescription(prescription);
    setSelectedSupplements([]); // Reset supplement selection
    setShowOrderModal(true);
  };

  const handleSupplementToggle = (supplementName: string) => {
    setSelectedSupplements(prev => 
      prev.includes(supplementName)
        ? prev.filter(s => s !== supplementName)
        : [...prev, supplementName]
    );
  };

  const calculateTotalPrice = () => {
    if (!selectedPrescription) return 0;
    
    const supplementsPrice = selectedPrescription.suggestedSupplements
      .filter((supp: any) => selectedSupplements.includes(supp.name))
      .reduce((total: number, supp: any) => total + (supp.estimatedPrice || 0), 0);
    
    return supplementsPrice + 30; // Base medication price
  };

  const handleOrderFromAmazon = () => {
    const medicationName = selectedPrescription.medication;
    const selectedSuppNames = selectedSupplements.join(' ');
    const searchQuery = encodeURIComponent(`${medicationName} ${selectedSuppNames} supplement PCOS`);
    window.open(`https://www.amazon.com/s?k=${searchQuery}&ref=nav_bb_sb`, '_blank');
    setShowOrderModal(false);
  };

  const handleOrderFromLocalPharmacy = () => {
    const medicationName = selectedPrescription.medication;
    const userRegion = userData?.region || 'de';
    const pharmacyUrls = {
      'pk': `https://sehat.com.pk/search?q=${encodeURIComponent(medicationName)}`,
      'us': `https://www.cvs.com/shop/search?searchTerm=${encodeURIComponent(medicationName)}`,
      'uk': `https://www.boots.com/webapp/wcs/stores/servlet/Search?storeId=10052&langId=-1&searchTerm=${encodeURIComponent(medicationName)}`,
      'de': `https://www.shop-apotheke.com/search.htm?search=${encodeURIComponent(medicationName)}`,
      'ca': `https://www.rexall.ca/search?q=${encodeURIComponent(medicationName)}`,
    };

    const defaultUrl = pharmacyUrls[userRegion as keyof typeof pharmacyUrls] || pharmacyUrls['us'];
    window.open(defaultUrl, '_blank');
    setShowOrderModal(false);
  };

  const renderPrescriptions = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-2xl border border-purple-200">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
            <Pill className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Your Prescriptions</h2>
            <p className="text-sm text-gray-600">Manage your PCOS medications and supplements</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-green-100 text-green-700 border-green-300">
            {mockPrescriptions.filter(p => p.status === 'Active').length} Active
          </Badge>
          <Badge variant="outline" className="border-purple-300 text-purple-700">
            PCOS Specialized
          </Badge>
        </div>
      </div>

      {/* Prescription Cards */}
      <div className="space-y-4">
        {mockPrescriptions.map((prescription, index) => (
          <motion.div
            key={prescription.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="bg-white/80 backdrop-blur-sm border-purple-200 shadow-lg hover:shadow-xl transition-all duration-200">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-800">{prescription.medication}</h3>
                        <Badge className={`${
                          prescription.pcosRating >= 4 
                            ? 'bg-green-100 text-green-700 border-green-300'
                            : 'bg-yellow-100 text-yellow-700 border-yellow-300'
                        }`}>
                          ⭐ {prescription.pcosRating}/5 for PCOS
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">
                        <strong>Prescribed by:</strong> {prescription.doctor}
                      </p>
                      <p className="text-sm text-purple-600 font-medium">
                        {prescription.primaryUse}
                      </p>
                    </div>
                    <Badge className={`${
                      prescription.status === 'Active' 
                        ? 'bg-green-100 text-green-700 border-green-300'
                        : 'bg-gray-100 text-gray-700 border-gray-300'
                    }`}>
                      {prescription.status}
                    </Badge>
                  </div>

                  {/* Dosage Info */}
                  <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium text-gray-700">Dosage:</span>
                        <p className="text-gray-600">{prescription.dosage}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Frequency:</span>
                        <p className="text-gray-600">{prescription.frequency}</p>
                      </div>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700 text-sm">Instructions:</span>
                      <p className="text-sm text-gray-600 mt-1">{prescription.instructions}</p>
                    </div>
                  </div>

                  {/* Suggested Supplements */}
                  {prescription.suggestedSupplements && prescription.suggestedSupplements.length > 0 && (
                    <div className="bg-blue-50 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <Plus className="w-4 h-4 text-blue-600" />
                        <h4 className="font-medium text-blue-800">Recommended Paired Supplements</h4>
                      </div>
                      <div className="space-y-3">
                        {prescription.suggestedSupplements.map((supplement: any, suppIndex: number) => (
                          <div key={suppIndex} className="bg-white rounded-lg p-3 border border-blue-200">
                            <div className="flex items-start justify-between mb-2">
                              <h5 className="font-medium text-gray-800">{supplement.name}</h5>
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-blue-600 font-medium">{supplement.dosage}</span>
                                <Badge className="bg-green-100 text-green-700 text-xs">
                                  ${supplement.estimatedPrice}
                                </Badge>
                              </div>
                            </div>
                            <p className="text-sm text-gray-600 mb-1">{supplement.reason}</p>
                            <p className="text-xs text-gray-500">
                              <strong>Best time:</strong> {supplement.timing}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-2">
                    <Button
                      onClick={() => handleOrderPrescription(prescription)}
                      className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Order Medication
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1 border-purple-300 text-purple-700 hover:bg-purple-50"
                    >
                      <AlertCircle className="w-4 h-4 mr-2" />
                      Set Reminder
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Enhanced Order Modal with Supplement Selection */}
      <Dialog open={showOrderModal} onOpenChange={setShowOrderModal}>
        <DialogContent className="max-w-lg mx-auto bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 border-2 border-purple-200 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-center text-xl font-bold text-gray-800 flex items-center justify-center gap-2">
              <Pill className="w-6 h-6 text-purple-600" />
              Order {selectedPrescription?.medication}
            </DialogTitle>
            <DialogDescription className="text-center text-gray-600">
              Choose your supplements and where you'd like to purchase
            </DialogDescription>
          </DialogHeader>

          {selectedPrescription && (
            <div className="space-y-6 py-4">
              {/* Main Medication */}
              <div className="bg-white/70 rounded-xl p-4 border border-purple-200">
                <div className="flex items-center gap-3 mb-2">
                  <Pill className="w-5 h-5 text-purple-600" />
                  <h4 className="font-semibold text-gray-800">Primary Medication</h4>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium">{selectedPrescription.medication}</span>
                  <Badge className="bg-purple-100 text-purple-700">{selectedPrescription.dosage}</Badge>
                </div>
              </div>

              {/* Supplement Selection */}
              {selectedPrescription.suggestedSupplements && (
                <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                  <div className="flex items-center gap-2 mb-4">
                    <Plus className="w-5 h-5 text-blue-600" />
                    <h4 className="font-semibold text-blue-800">Add Recommended Supplements</h4>
                  </div>
                  
                  <div className="space-y-3">
                    {selectedPrescription.suggestedSupplements.map((supp: any, index: number) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white rounded-lg p-3 border border-blue-200"
                      >
                        <div className="flex items-start gap-3">
                          <Checkbox
                            id={`supplement-${index}`}
                            checked={selectedSupplements.includes(supp.name)}
                            onCheckedChange={() => handleSupplementToggle(supp.name)}
                            className="mt-1"
                          />
                          
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <label 
                                htmlFor={`supplement-${index}`}
                                className="font-medium text-gray-800 cursor-pointer"
                              >
                                {supp.name}
                              </label>
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-blue-600 font-medium">{supp.dosage}</span>
                                <Badge className="bg-green-100 text-green-700 text-xs">
                                  ${supp.estimatedPrice}
                                </Badge>
                              </div>
                            </div>
                            
                            <p className="text-sm text-gray-600 mb-1">{supp.reason}</p>
                            <p className="text-xs text-gray-500">
                              <strong>Best time:</strong> {supp.timing}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  
                  {selectedSupplements.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-green-800">
                          Selected: {selectedSupplements.length} supplement{selectedSupplements.length > 1 ? 's' : ''}
                        </span>
                        <span className="text-lg font-bold text-green-700">
                          Total: ${calculateTotalPrice()}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}

              {/* Order Options */}
              <div className="space-y-3">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <Card 
                    className="border-2 border-orange-200 hover:border-orange-400 transition-all duration-200 cursor-pointer group"
                    onClick={handleOrderFromAmazon}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-yellow-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                          <Package className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800 group-hover:text-orange-600 transition-colors">
                            Order from Amazon
                          </h3>
                          <p className="text-sm text-gray-600">
                            Fast delivery • Supplements available • Prime benefits
                          </p>
                          {selectedSupplements.length > 0 && (
                            <p className="text-xs text-orange-600 font-medium mt-1">
                              Including {selectedSupplements.length} selected supplement{selectedSupplements.length > 1 ? 's' : ''}
                            </p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Card 
                    className="border-2 border-green-200 hover:border-green-400 transition-all duration-200 cursor-pointer group"
                    onClick={handleOrderFromLocalPharmacy}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                          <Pill className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800 group-hover:text-green-600 transition-colors">
                            Local Pharmacy
                          </h3>
                          <p className="text-sm text-gray-600">
                            Professional consultation • Insurance coverage • Same day pickup
                          </p>
                          {selectedSupplements.length > 0 && (
                            <p className="text-xs text-green-600 font-medium mt-1">
                              Medication only - supplements available separately
                            </p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setShowOrderModal(false)}
                  variant="outline"
                  className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    setSelectedSupplements([]);
                    // Select all supplements
                    setSelectedSupplements(selectedPrescription.suggestedSupplements.map((s: any) => s.name));
                  }}
                  variant="outline"
                  className="flex-1 border-blue-300 text-blue-700 hover:bg-blue-50"
                >
                  Select All
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );

  const renderFindDoctors = () => (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Search doctors by name or specialty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 border-pink-200 focus:border-pink-400 bg-pink-50/50"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="px-3"
          >
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        {/* Country Filter */}
        <div className="flex items-center gap-3">
          <Globe className="w-5 h-5 text-gray-600" />
          <Select value={selectedCountry} onValueChange={setSelectedCountry}>
            <SelectTrigger className="w-48 border-pink-200 focus:border-pink-400">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {countries.map(country => (
                <SelectItem key={country.id} value={country.id}>
                  <div className="flex items-center gap-2">
                    <span>{country.flag}</span>
                    <span>{country.name}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Results Info */}
        <div className="text-sm text-gray-600">
          Found {filteredDoctors.length} doctors
          {selectedCountry !== 'global' && ` in ${countries.find(c => c.id === selectedCountry)?.name}`}
          {searchQuery && ` matching "${searchQuery}"`}
        </div>
      </div>

      {/* Doctor Cards */}
      <div className="space-y-4">
        {filteredDoctors.map((doctor, index) => (
          <motion.div
            key={doctor.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="bg-white/70 backdrop-blur-sm border-pink-200 shadow-md hover:shadow-lg transition-all duration-200">
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-gradient-to-br from-pink-200 to-purple-200 flex-shrink-0">
                    <img 
                      src={doctor.image} 
                      alt={doctor.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-800">{doctor.name}</h3>
                        <p className="text-sm text-gray-600">{doctor.specialty}</p>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <MapPin className="w-4 h-4" />
                          {doctor.location}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-pink-600">
                          {userCurrency} {convertCurrency(doctor.originalFee, doctor.originalCurrency)}
                        </div>
                        <div className="text-xs text-gray-500">per consultation</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="font-medium">{doctor.rating}</span>
                        <span className="text-gray-500">({doctor.reviews} reviews)</span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {doctor.experience} exp
                      </Badge>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {doctor.languages.map((lang, langIndex) => (
                        <Badge key={`${doctor.id}-lang-${langIndex}`} variant="secondary" className="text-xs">
                          {lang}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${
                          doctor.availability.includes('Today') ? 'bg-green-500' : 'bg-yellow-500'
                        }`} />
                        <span className="text-sm text-gray-600">{doctor.availability}</span>
                      </div>
                      
                      <div className="flex gap-2">
                        {doctor.consultationType.includes('Video Call') && (
                          <Button size="sm" className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 h-8">
                            <Video className="w-4 h-4 mr-1" />
                            Video
                          </Button>
                        )}
                        {doctor.consultationType.includes('In-person') && (
                          <Button size="sm" variant="outline" className="px-3 py-1 h-8">
                            <Calendar className="w-4 h-4 mr-1" />
                            Book
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderAppointments = () => (
    <div className="space-y-6">
      <div className="text-center py-8">
        <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-600 mb-2">No Upcoming Appointments</h3>
        <p className="text-gray-500 mb-4">Book your first consultation with a PCOS specialist</p>
        <Button 
          onClick={() => setActiveTab('find')}
          className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
        >
          Find Doctors
        </Button>
      </div>
    </div>
  );

  const renderLabLocator = () => (
    <div className="space-y-6">
      {/* Lab Search */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <TestTube className="w-6 h-6 text-pink-600" />
          <h2 className="text-xl font-semibold text-gray-800">Find Nearest Labs</h2>
        </div>
        
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-2xl border border-blue-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <TestTube className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-blue-800">Lab Tests Recommended</h3>
              <p className="text-sm text-blue-600">Dr. Sarah Mueller prescribed the following tests</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Hormone Panel', 'Insulin Test', 'Thyroid Function', 'Lipid Profile'].map((test, testIndex) => (
              <Badge key={`test-${testIndex}`} className="bg-blue-100 text-blue-800 border-blue-300">
                {test}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Map Placeholder */}
      <Card className="bg-white/70 backdrop-blur-sm border-pink-200 shadow-lg overflow-hidden">
        <div className="h-48 bg-gradient-to-br from-green-100 via-blue-100 to-purple-100 relative flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-green-600 mx-auto mb-2" />
            <p className="text-gray-700 font-medium">Interactive Map</p>
            <p className="text-sm text-gray-500">Showing labs near your location</p>
          </div>
          
          {/* Mock Map Markers */}
          <div className="absolute top-6 left-8">
            <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg animate-pulse">
              1
            </div>
          </div>
          <div className="absolute top-12 right-12">
            <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg animate-pulse">
              2
            </div>
          </div>
          <div className="absolute bottom-8 left-1/3">
            <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg animate-pulse">
              3
            </div>
          </div>
        </div>
      </Card>

      {/* Lab Results */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-800">Nearby Laboratories</h3>
          <Button variant="outline" size="sm">
            <Navigation className="w-4 h-4 mr-1" />
            Get Directions
          </Button>
        </div>

        {mockLabs.map((lab, index) => (
          <motion.div
            key={lab.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="bg-white/70 backdrop-blur-sm border-pink-200 shadow-md hover:shadow-lg transition-all duration-200">
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-800">{lab.name}</h3>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      {lab.address}
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-sm">
                      <div className="flex items-center gap-1">
                        <Navigation className="w-4 h-4 text-blue-500" />
                        <span className="text-blue-600 font-medium">{lab.distance}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span>{lab.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-green-500" />
                        <span className="text-green-600">{lab.waitTime}</span>
                      </div>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-800 border-green-300">
                    Open
                  </Badge>
                </div>

                <div className="space-y-2 mb-3">
                  <p className="text-sm text-gray-600">
                    <strong>Hours:</strong> {lab.openHours}
                  </p>
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-1">Available Tests:</p>
                    <div className="flex flex-wrap gap-1">
                      {lab.tests.map((test, testIndex) => (
                        <Badge key={`lab-${lab.id}-test-${testIndex}`} variant="outline" className="text-xs">
                          {test}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" className="flex-1 bg-gradient-to-r from-green-500 to-blue-600 text-white">
                    <Navigation className="w-4 h-4 mr-1" />
                    Get Directions
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Phone className="w-4 h-4 mr-1" />
                    Call Lab
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-6 max-w-md mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-2"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
            <Stethoscope className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Healthcare</h1>
        </div>
        <p className="text-gray-600">Connect with PCOS specialists worldwide</p>
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex space-x-1 bg-gray-100 p-1 rounded-2xl"
      >
        {[
          { id: 'find', label: 'Find Doctors', icon: Search },
          { id: 'appointments', label: 'Appointments', icon: Calendar },
          { id: 'prescriptions', label: 'Prescriptions', icon: Pill },
          { id: 'lab-locator', label: 'Lab Locator', icon: TestTube }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex flex-col items-center justify-center gap-1 py-2 px-2 rounded-xl transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-white shadow-md text-pink-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          );
        })}
      </motion.div>

      {/* Tab Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'find' && renderFindDoctors()}
            {activeTab === 'appointments' && renderAppointments()}
            {activeTab === 'prescriptions' && renderPrescriptions()}
            {activeTab === 'lab-locator' && renderLabLocator()}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}