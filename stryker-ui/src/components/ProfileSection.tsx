'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { 
  User, 
  Calendar, 
  MapPin, 
  Edit3, 
  Heart, 
  AlertTriangle, 
  Clock,
  CheckCircle,
  XCircle,
  TrendingUp,
  Award
} from 'lucide-react';

interface ProfileData {
  name: string;
  email: string;
  department: string;
  avatar?: string;
  totalBookings: number;
  favoriteDesks: string[];
  recentBookings: { desk: string; date: string; duration: string; status: string }[];
}

interface ReportIssue {
  desk: string;
  issue: string;
  description: string;
}

interface ProfileSectionProps {
  userData: ProfileData;
}

export default function ProfileSection({ userData }: ProfileSectionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState(userData);
  const [reportIssue, setReportIssue] = useState<ReportIssue>({ desk: '', issue: '', description: '' });

  const handleSaveProfile = () => setIsEditing(false);
  const handleReportIssue = () => setReportIssue({ desk: '', issue: '', description: '' });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'cancelled': return <XCircle className="h-4 w-4 text-red-500" />;
      default: return <Clock className="h-4 w-4 text-yellow-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-yellow-100 text-yellow-800';
    }
  };

  const getInitials = (name: string) =>
    name.split(' ').map(n => n[0]).join('');

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4">
              {/* Avatar */}
              <div className="relative w-20 h-20 flex-shrink-0 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center text-xl font-semibold border-2 border-primary/20">
                {profileData.avatar ? (
                  <img src={profileData.avatar} alt={profileData.name} className="w-full h-full object-cover" />
                ) : (
                  <span>{getInitials(profileData.name)}</span>
                )}
              </div>

              <div className="space-y-1">
                <h2 className="text-xl font-semibold">{profileData.name}</h2>
                <p className="text-muted-foreground">{profileData.email}</p>
                <Badge variant="outline">{profileData.department}</Badge>
              </div>
            </div>

            <Button onClick={() => setIsEditing(true)} variant="outline" size="sm">
              <Edit3 className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { label: 'Total Bookings', value: profileData.totalBookings, color: 'text-blue-600' },
              { label: 'Favorite Desks', value: profileData.favoriteDesks.length, color: 'text-green-600' },
              { label: 'Show-up Rate', value: '98%', color: 'text-purple-600' }
            ].map((stat) => (
              <motion.div key={stat.label} className="text-center p-4 bg-card rounded-lg border" whileHover={{ scale: 1.02 }}>
                <div className={`text-2xl font-semibold ${stat.color}`}>{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="bookings" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="bookings">Booking History</TabsTrigger>
          <TabsTrigger value="favorites">Favorites</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
        </TabsList>

        {/* Bookings */}
        <TabsContent value="bookings">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>Recent Bookings</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {profileData.recentBookings.map((booking, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                    className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50"
                  >
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(booking.status)}
                      <div>
                        <div className="font-medium">{booking.desk}</div>
                        <div className="text-sm text-muted-foreground">{new Date(booking.date).toLocaleDateString()} • {booking.duration}</div>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded ${getStatusColor(booking.status)}`}>{booking.status}</span>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Favorites */}
        <TabsContent value="favorites">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Heart className="h-5 w-5" />
                <span>Favorite Desks</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {profileData.favoriteDesks.map((desk, i) => (
                  <motion.div key={desk} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}
                    className="p-4 border rounded-lg text-center hover:bg-muted/50"
                  >
                    <MapPin className="h-6 w-6 mx-auto mb-2 text-primary" />
                    <div className="font-medium">{desk}</div>
                    <div className="text-sm text-muted-foreground">Booked {Math.floor(Math.random() * 15) + 1} times</div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Reports */}
        <TabsContent value="reports">
          <Card>
            <CardHeader className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5" />
                <span>Issue Reports</span>
              </CardTitle>

              <Dialog>
                <DialogTrigger asChild>
                  <Button size="sm"><AlertTriangle className="h-4 w-4 mr-2" /> Report Issue</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader><DialogTitle>Report Desk Issue</DialogTitle></DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <label className="block mb-1 text-sm font-medium">Desk ID</label>
                      <input type="text" className="w-full border rounded px-3 py-2" placeholder="e.g., A-12" 
                        value={reportIssue.desk} onChange={(e) => setReportIssue({...reportIssue, desk: e.target.value})} />
                    </div>
                    <div>
                      <label className="block mb-1 text-sm font-medium">Issue Type</label>
                      <input type="text" className="w-full border rounded px-3 py-2" placeholder="e.g., Monitor not working" 
                        value={reportIssue.issue} onChange={(e) => setReportIssue({...reportIssue, issue: e.target.value})} />
                    </div>
                    <div>
                      <label className="block mb-1 text-sm font-medium">Description</label>
                      <textarea className="w-full border rounded px-3 py-2" placeholder="Please describe the issue in detail..."
                        value={reportIssue.description} onChange={(e) => setReportIssue({...reportIssue, description: e.target.value})} />
                    </div>
                    <Button onClick={handleReportIssue} className="w-full">Submit Report</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <AlertTriangle className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p>No issues reported recently</p>
                <p className="text-sm">Keep up the good work!</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Achievements */}
        <TabsContent value="achievements">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="h-5 w-5" />
                <span>Achievements & Badges</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: 'Early Bird', description: 'Booked 10 morning slots', icon: '🌅', earned: true },
                  { name: 'Clean Desk', description: 'Maintained clean workspace streak', icon: '✨', earned: true },
                  { name: 'Team Player', description: 'Shared desk with colleagues', icon: '🤝', earned: false },
                  { name: 'Loyal User', description: 'Used same desk 20 times', icon: '💎', earned: true },
                  { name: 'Week Warrior', description: 'Booked all 5 weekdays', icon: '⚡', earned: false },
                  { name: 'Punctual Pro', description: '100% show-up rate', icon: '⏰', earned: true }
                ].map((ach, i) => (
                  <motion.div key={ach.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                    className={`p-4 border rounded-lg text-center ${ach.earned ? 'bg-primary/5 border-primary/20' : 'opacity-50'}`}
                  >
                    <div className="text-2xl mb-2">{ach.icon}</div>
                    <div className="font-medium">{ach.name}</div>
                    <div className="text-sm text-muted-foreground">{ach.description}</div>
                    {ach.earned && <Badge className="mt-2" variant="secondary">Earned</Badge>}
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Edit Profile Dialog */}
      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Profile</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block mb-1 text-sm font-medium">Full Name</label>
              <input type="text" className="w-full border rounded px-3 py-2" value={profileData.name}
                onChange={(e) => setProfileData({...profileData, name: e.target.value})} />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium">Email</label>
              <input type="email" className="w-full border rounded px-3 py-2" value={profileData.email}
                onChange={(e) => setProfileData({...profileData, email: e.target.value})} />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium">Department</label>
              <input type="text" className="w-full border rounded px-3 py-2" value={profileData.department}
                onChange={(e) => setProfileData({...profileData, department: e.target.value})} />
            </div>
            <div className="flex space-x-3">
              <Button onClick={() => setIsEditing(false)} variant="outline" className="flex-1">Cancel</Button>
              <Button onClick={handleSaveProfile} className="flex-1">Save Changes</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
