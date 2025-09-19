import { useState, useEffect, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { VehicleCard } from "@/components/VehicleCard";
import { Vehicle, SortField, SortOrder } from "@/types/vehicle";
import { vehicleService } from "@/services/vehicleService";
import { Search, SortAsc, SortDesc, Car, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const VehicleList = () => {
  const { toast } = useToast();
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState<SortField>("price");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

  const fetchVehicles = async () => {
    setIsLoading(true);
    try {
      const data = await vehicleService.getVehicles(
        searchTerm,
        sortField,
        sortOrder
      );
      setVehicles(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load vehicles. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, [searchTerm, sortField, sortOrder]);

  const toggleSortOrder = () => {
    setSortOrder((current) => (current === "asc" ? "desc" : "asc"));
  };

  const totalVehicles = vehicles.length;
  const averagePrice = useMemo(() => {
    if (vehicles.length === 0) return 0;
    return Math.round(
      vehicles.reduce((sum, v) => sum + v.price, 0) / vehicles.length
    );
  }, [vehicles]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: "GBP",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-primary text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-3 mb-4">
            <Car className="h-8 w-8" />
            <h1 className="text-3xl font-bold">Premium Auto Inventory</h1>
          </div>
          <p className="text-lg opacity-90">
            Discover your perfect vehicle from our premium selection
          </p>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filter Controls */}
        <Card className="mb-8 shadow-card bg-gradient-card border-0">
          <CardHeader>
            <CardTitle className="text-automotive-dark">
              Search & Filter
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by make, model, or color..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 text-lg"
                />
              </div>

              <div className="flex gap-2">
                <Select
                  value={sortField}
                  onValueChange={(value: SortField) => setSortField(value)}
                >
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="price">Price</SelectItem>
                    <SelectItem value="year">Year</SelectItem>
                    <SelectItem value="mileage">Mileage</SelectItem>
                  </SelectContent>
                </Select>

                <Button
                  variant="outline"
                  size="icon"
                  onClick={toggleSortOrder}
                  className="shrink-0"
                >
                  {sortOrder === "asc" ? (
                    <SortAsc className="h-4 w-4" />
                  ) : (
                    <SortDesc className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="shadow-card bg-gradient-card border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-automotive-medium">
                    Total Vehicles
                  </p>
                  <p className="text-2xl font-bold text-automotive-dark">
                    {totalVehicles}
                  </p>
                </div>
                <Badge variant="secondary" className="text-lg px-3 py-1">
                  Available
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card bg-gradient-card border-0">
            <CardContent className="p-6">
              <div>
                <p className="text-sm text-automotive-medium">Average Price</p>
                <p className="text-2xl font-bold text-primary">
                  {formatCurrency(averagePrice)}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card bg-gradient-card border-0">
            <CardContent className="p-6">
              <div>
                <p className="text-sm text-automotive-medium">Current Filter</p>
                <p className="text-lg font-semibold text-automotive-dark capitalize">
                  {sortField} (
                  {sortOrder === "asc" ? "Low to High" : "High to Low"})
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Vehicle Grid */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2 text-lg text-automotive-medium">
              Loading vehicles...
            </span>
          </div>
        ) : vehicles.length === 0 ? (
          <Card className="shadow-card bg-gradient-card border-0">
            <CardContent className="p-12 text-center">
              <Car className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-automotive-dark mb-2">
                No vehicles found
              </h3>
              <p className="text-automotive-medium">
                Try adjusting your search terms or filters to find more
                vehicles.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {vehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default VehicleList;
