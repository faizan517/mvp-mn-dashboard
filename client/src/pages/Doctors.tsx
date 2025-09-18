import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Plus, Download, User, Phone, Mail, MapPin, FileText, DollarSign, Calendar } from "lucide-react";
import StatusBadge from "@/components/ui/StatusBadge";
import type { Doctor } from "@shared/schema";

export default function Doctors() {
  const [searchQuery, setSearchQuery] = useState("");
  const [specialtyFilter, setSpecialtyFilter] = useState("all");
  const [cityFilter, setCityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const { data: doctors = [], isLoading } = useQuery<Doctor[]>({
    queryKey: ['/api/doctors'],
  });

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doctor.licenseNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = specialtyFilter === "all" || 
                            (doctor.specialties && doctor.specialties.some(s => 
                              s.toLowerCase().includes(specialtyFilter.toLowerCase())
                            ));
    const matchesCity = cityFilter === "all" || doctor.city.toLowerCase() === cityFilter.toLowerCase();
    const matchesStatus = statusFilter === "all" || doctor.status === statusFilter;
    
    return matchesSearch && matchesSpecialty && matchesCity && matchesStatus;
  });

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  };

  const getAvatarColor = (name: string) => {
    const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500', 'bg-pink-500'];
    const index = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % colors.length;
    return colors[index];
  };

  const formatSpecialties = (specialties: string[] | null) => {
    if (!specialties || specialties.length === 0) return 'N/A';
    return specialties.join(', ');
  };

  const handleViewDoctor = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setIsDetailsOpen(true);
  };

  const handleCloseDetails = () => {
    setIsDetailsOpen(false);
    setSelectedDoctor(null);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-1/3 mb-2"></div>
          <div className="h-4 bg-muted rounded w-1/2"></div>
        </div>
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-12 bg-muted rounded animate-pulse"></div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-foreground" data-testid="text-page-header">
            Doctor Management
          </h2>
          <p className="text-muted-foreground">Manage doctor profiles, specialties, and availability</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="secondary" data-testid="button-export">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button data-testid="button-add-doctor">
            <Plus className="h-4 w-4 mr-2" />
            Add Doctor
          </Button>
        </div>
      </div>

      <Card>
        {/* Filters */}
        <div className="p-6 border-b border-border">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Input
              type="text"
              placeholder="Search doctors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-testid="input-search-doctors"
            />
            <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
              <SelectTrigger data-testid="select-specialty-filter">
                <SelectValue placeholder="All Specialties" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Specialties</SelectItem>
                <SelectItem value="general physician">General Physician</SelectItem>
                <SelectItem value="heart specialist">Heart Specialist</SelectItem>
                <SelectItem value="orthopedic">Orthopedic</SelectItem>
                <SelectItem value="surgeon">Surgeon</SelectItem>
                <SelectItem value="paeds">Paeds</SelectItem>
              </SelectContent>
            </Select>
            <Select value={cityFilter} onValueChange={setCityFilter}>
              <SelectTrigger data-testid="select-city-filter">
                <SelectValue placeholder="All Cities" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Cities</SelectItem>
                <SelectItem value="karachi">Karachi</SelectItem>
                <SelectItem value="lahore">Lahore</SelectItem>
                <SelectItem value="islamabad">Islamabad</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger data-testid="select-status-filter">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="enabled">Available</SelectItem>
                <SelectItem value="disabled">Unavailable</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted">
                <TableHead>Doctor</TableHead>
                <TableHead>License #</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Specialties</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDoctors.map((doctor) => (
                <TableRow key={doctor.id} className="hover:bg-muted/50" data-testid={`row-doctor-${doctor.id}`}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-medium ${getAvatarColor(doctor.name)}`}>
                        {getInitials(doctor.name)}
                      </div>
                      <div>
                        <div className="font-medium" data-testid={`text-doctor-name-${doctor.id}`}>
                          {doctor.name}
                        </div>
                        <div className="text-sm text-muted-foreground" data-testid={`text-doctor-city-${doctor.id}`}>
                          {doctor.city}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground" data-testid={`text-license-${doctor.id}`}>
                    {doctor.licenseNumber}
                  </TableCell>
                  <TableCell className="text-muted-foreground" data-testid={`text-phone-${doctor.id}`}>
                    {doctor.phone}
                  </TableCell>
                  <TableCell>
                    <div className="text-sm" data-testid={`text-specialties-${doctor.id}`}>
                      {formatSpecialties(doctor.specialties)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={doctor.status}>
                      {doctor.status}
                    </StatusBadge>
                  </TableCell>
                  <TableCell>
                    <Button
                      className="bg-primary hover:bg-primary/90"
                      size="sm"
                      onClick={() => handleViewDoctor(doctor)}
                      data-testid={`button-view-${doctor.id}`}
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-border flex items-center justify-between">
          <span className="text-sm text-muted-foreground" data-testid="text-pagination-info">
            Showing {filteredDoctors.length} of {doctors.length} entries
          </span>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" disabled data-testid="button-previous">
              Previous
            </Button>
            <Button variant="default" size="sm" data-testid="button-page-1">
              1
            </Button>
            <Button variant="outline" size="sm" disabled data-testid="button-next">
              Next
            </Button>
          </div>
        </div>
      </Card>

      {/* Doctor Details Dialog */}
      <Dialog open={isDetailsOpen} onOpenChange={handleCloseDetails}>
        <DialogContent className="max-w-2xl" data-testid="dialog-doctor-details">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white text-lg font-semibold ${selectedDoctor ? getAvatarColor(selectedDoctor.name) : 'bg-gray-400'}`}>
                {selectedDoctor ? getInitials(selectedDoctor.name) : 'D'}
              </div>
              {selectedDoctor?.name || 'Doctor Details'}
            </DialogTitle>
            <DialogDescription>
              View doctor profile, specialties, and contact information
            </DialogDescription>
          </DialogHeader>

          {selectedDoctor && (
            <div className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Full Name</p>
                      <p className="font-medium" data-testid="text-doctor-detail-name">{selectedDoctor.name}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Email Address</p>
                      <p className="font-medium" data-testid="text-doctor-detail-email">
                        {selectedDoctor.email || 'Not provided'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Phone Number</p>
                      <p className="font-medium" data-testid="text-doctor-detail-phone">
                        {selectedDoctor.phone || 'Not provided'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">City</p>
                      <p className="font-medium" data-testid="text-doctor-detail-city">{selectedDoctor.city}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">License Number</p>
                      <p className="font-medium" data-testid="text-doctor-detail-license">{selectedDoctor.licenseNumber}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <DollarSign className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Consultation Fee</p>
                      <p className="font-medium" data-testid="text-doctor-detail-fee">
                        {selectedDoctor.fee ? `Rs. ${selectedDoctor.fee}` : 'Not specified'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Availability</p>
                      <p className="font-medium" data-testid="text-doctor-detail-availability">
                        {selectedDoctor.availability || 'Contact for schedule'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Specialties */}
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Medical Specialties</p>
                  <div className="flex flex-wrap gap-2" data-testid="specialties-list">
                    {selectedDoctor.specialties && selectedDoctor.specialties.length > 0 ? (
                      selectedDoctor.specialties.map((specialty, index) => (
                        <Badge key={index} variant="secondary" className="bg-primary/10 text-primary">
                          {specialty}
                        </Badge>
                      ))
                    ) : (
                      <Badge variant="outline">No specialties listed</Badge>
                    )}
                  </div>
                </div>
              </div>

              {/* Status */}
              <div className="flex items-center justify-between pt-4 border-t">
                <div>
                  <p className="text-sm text-muted-foreground">Current Status</p>
                  <div className="mt-1">
                    <StatusBadge status={selectedDoctor.status} data-testid="badge-doctor-detail-status">
                      {selectedDoctor.status === 'enabled' ? 'Available' : 'Unavailable'}
                    </StatusBadge>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-4 border-t">
                <Button variant="outline" onClick={handleCloseDetails} className="flex-1" data-testid="button-close-details">
                  Close
                </Button>
                <Button className="flex-1" data-testid="button-edit-doctor">
                  Edit Doctor
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
