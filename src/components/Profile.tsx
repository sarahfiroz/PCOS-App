import React, { useState } from 'react';
import { User, Edit2, Save, Mail, MapPin, Calendar, Weight, Ruler, Globe } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Separator } from './ui/separator';

export function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    age: '28',
    height: '165',
    weight: '68',
    location: 'New York, NY',
    language: 'English',
    pcosStatus: 'Diagnosed',
    pcosType: 'Insulin Resistant',
    diagnosedDate: '2022-03-15'
  });

  const handleSave = () => {
    setIsEditing(false);
    // In real app, save to backend
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <CardTitle>Profile Settings</CardTitle>
                <p className="text-muted-foreground">Manage your personal information and preferences</p>
              </div>
            </div>
            <Button 
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              className="gap-2"
            >
              {isEditing ? <Save className="w-4 h-4" /> : <Edit2 className="w-4 h-4" />}
              {isEditing ? 'Save Changes' : 'Edit Profile'}
            </Button>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={profileData.name}
                onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                disabled={!isEditing}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  className="pl-10"
                  value={profileData.email}
                  onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                  disabled={!isEditing}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <div className="relative">
                  <Calendar className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                  <Input
                    id="age"
                    className="pl-10"
                    value={profileData.age}
                    onChange={(e) => setProfileData({...profileData, age: e.target.value})}
                    disabled={!isEditing}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <div className="relative">
                  <MapPin className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                  <Input
                    id="location"
                    className="pl-10"
                    value={profileData.location}
                    onChange={(e) => setProfileData({...profileData, location: e.target.value})}
                    disabled={!isEditing}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Health Information */}
        <Card>
          <CardHeader>
            <CardTitle>Health Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="height">Height (cm)</Label>
                <div className="relative">
                  <Ruler className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                  <Input
                    id="height"
                    className="pl-10"
                    value={profileData.height}
                    onChange={(e) => setProfileData({...profileData, height: e.target.value})}
                    disabled={!isEditing}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <div className="relative">
                  <Weight className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                  <Input
                    id="weight"
                    className="pl-10"
                    value={profileData.weight}
                    onChange={(e) => setProfileData({...profileData, weight: e.target.value})}
                    disabled={!isEditing}
                  />
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="language">Language Preference</Label>
              <Select value={profileData.language} disabled={!isEditing}>
                <SelectTrigger>
                  <Globe className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="English">English</SelectItem>
                  <SelectItem value="Spanish">Spanish</SelectItem>
                  <SelectItem value="French">French</SelectItem>
                  <SelectItem value="German">German</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* PCOS Information */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-purple-700">PCOS Status & Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="pcosStatus">PCOS Status</Label>
                <Select value={profileData.pcosStatus} disabled={!isEditing}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Diagnosed">Diagnosed</SelectItem>
                    <SelectItem value="Suspected">Suspected</SelectItem>
                    <SelectItem value="Under Investigation">Under Investigation</SelectItem>
                    <SelectItem value="Not Diagnosed">Not Diagnosed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="pcosType">PCOS Type</Label>
                <Select value={profileData.pcosType} disabled={!isEditing}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Insulin Resistant">Insulin Resistant</SelectItem>
                    <SelectItem value="Post-Pill">Post-Pill</SelectItem>
                    <SelectItem value="Inflammatory">Inflammatory</SelectItem>
                    <SelectItem value="Adrenal">Adrenal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="diagnosedDate">Diagnosed Date</Label>
                <Input
                  id="diagnosedDate"
                  type="date"
                  value={profileData.diagnosedDate}
                  onChange={(e) => setProfileData({...profileData, diagnosedDate: e.target.value})}
                  disabled={!isEditing}
                />
              </div>
            </div>
            
            <Separator />
            
            {/* Quick Setup Options */}
            <div className="space-y-3">
              <h4 className="font-medium">Quick Setup</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button variant="outline" className="justify-start gap-2" disabled={!isEditing}>
                  Connect Google Account
                </Button>
                <Button variant="outline" className="justify-start gap-2" disabled={!isEditing}>
                  Connect Facebook Account
                </Button>
              </div>
            </div>
            
            {/* Privacy Settings */}
            <Separator />
            <div className="space-y-3">
              <h4 className="font-medium">Privacy Settings</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Share data with healthcare provider</Label>
                    <p className="text-sm text-muted-foreground">Allow your doctor to access your cycle and health data</p>
                  </div>
                  <Switch defaultChecked disabled={!isEditing} />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Anonymous research participation</Label>
                    <p className="text-sm text-muted-foreground">Help improve PCOS research with anonymized data</p>
                  </div>
                  <Switch defaultChecked disabled={!isEditing} />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Personalized notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive tailored health tips and reminders</p>
                  </div>
                  <Switch defaultChecked disabled={!isEditing} />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}