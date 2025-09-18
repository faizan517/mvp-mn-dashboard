import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus } from "lucide-react";
import StatusBadge from "@/components/ui/StatusBadge";
import type { InsuranceCompany } from "@shared/schema";

export default function Insurance() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const { data: companies = [], isLoading } = useQuery<InsuranceCompany[]>({
    queryKey: ['/api/insurance'],
  });

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         company.contactPerson?.toLowerCase().includes(searchQuery.toLowerCase()) || false;
    const matchesStatus = statusFilter === "all" || company.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const formatDate = (date: Date | string | null) => {
    if (!date) return 'N/A';
    return new Intl.DateTimeFormat('en-GB', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date(date));
  };

  const getInitials = (name: string) => {
    return name.split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const getAvatarColor = (name: string) => {
    const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500', 'bg-pink-500'];
    const index = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % colors.length;
    return colors[index];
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
            Insurance Management
          </h2>
          <p className="text-muted-foreground">Manage insurance providers and policies</p>
        </div>
        <Button data-testid="button-create-insurance">
          <Plus className="h-4 w-4 mr-2" />
          Create Insurance Company
        </Button>
      </div>

      <Card>
        {/* Filters */}
        <div className="p-6 border-b border-border">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                type="text"
                placeholder="Search companies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search-companies"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]" data-testid="select-status-filter">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="secondary" data-testid="button-clear">
              Clear
            </Button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted">
                <TableHead>Company</TableHead>
                <TableHead>Contact Person</TableHead>
                <TableHead>Contact #</TableHead>
                <TableHead>Contact Email</TableHead>
                <TableHead>Valid Till</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCompanies.map((company) => (
                <TableRow key={company.id} className="hover:bg-muted/50" data-testid={`row-company-${company.id}`}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded flex items-center justify-center text-white text-sm font-medium ${getAvatarColor(company.name)}`}>
                        {getInitials(company.name)}
                      </div>
                      <div>
                        <div className="font-medium" data-testid={`text-company-name-${company.id}`}>
                          {company.name}
                        </div>
                        <div className="text-sm text-muted-foreground" data-testid={`text-company-country-${company.id}`}>
                          {company.country}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground" data-testid={`text-contact-person-${company.id}`}>
                    {company.contactPerson || 'N/A'}
                  </TableCell>
                  <TableCell className="text-muted-foreground" data-testid={`text-contact-number-${company.id}`}>
                    {company.contactNumber || 'N/A'}
                  </TableCell>
                  <TableCell className="text-muted-foreground" data-testid={`text-contact-email-${company.id}`}>
                    {company.contactEmail || 'N/A'}
                  </TableCell>
                  <TableCell className="text-muted-foreground" data-testid={`text-valid-till-${company.id}`}>
                    {formatDate(company.validTill)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={company.status}>
                      {company.status}
                    </StatusBadge>
                  </TableCell>
                  <TableCell>
                    <Button
                      className="bg-primary hover:bg-primary/90"
                      size="sm"
                      data-testid={`button-view-${company.id}`}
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
            Showing {filteredCompanies.length} of {companies.length} entries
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
    </div>
  );
}
