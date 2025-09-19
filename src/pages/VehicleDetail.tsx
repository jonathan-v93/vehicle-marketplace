import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { FinanceCalculator } from "@/components/FinanceCalculator";
import { Vehicle } from "@/types/vehicle";
import { vehicleService } from "@/services/vehicleService";
import {
  ArrowLeft,
  Car,
  Calendar,
  Gauge,
  Palette,
  BadgePoundSterling,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const VehicleDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVehicle = async () => {
      if (!id) {
        setError("Vehicle ID is required");
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        const vehicleData = await vehicleService.getVehicle(id);

        if (!vehicleData) {
          setError(`Vehicle with ID "${id}" not found`);
        } else {
          setVehicle(vehicleData);
        }
      } catch (error) {
        setError("Failed to load vehicle details");
        toast({
          title: "Error",
          description: "Failed to load vehicle details. Please try again.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchVehicle();
  }, [id, toast]);

  const handleBackToList = () => {
    navigate("/");
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: "GBP",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatMileage = (mileage: number) => {
    return new Intl.NumberFormat("en-GB").format(mileage);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
          <p className="text-lg text-automotive-medium">
            Loading vehicle details...
          </p>
        </div>
      </div>
    );
  }

  if (error || !vehicle) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <Button onClick={handleBackToList} variant="outline" className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Vehicle List
          </Button>

          <Card className="shadow-card bg-gradient-card border-0 max-w-2xl mx-auto">
            <CardContent className="p-12 text-center">
              <AlertCircle className="h-16 w-16 text-destructive mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-automotive-dark mb-2">
                Vehicle Not Found
              </h2>
              <p className="text-automotive-medium mb-6">
                {error || "The requested vehicle could not be found."}
              </p>
              <Button
                onClick={handleBackToList}
                className="bg-gradient-primary"
              >
                Return to Vehicle List
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-primary text-white">
        <div className="container mx-auto px-4 py-6">
          <Button
            onClick={handleBackToList}
            variant="ghost"
            className="mb-4 text-white hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Vehicle List
          </Button>

          <div className="flex items-center gap-3">
            <Car className="h-8 w-8" />
            <div>
              <h1 className="text-3xl font-bold">
                {vehicle.year} {vehicle.make} {vehicle.model}
              </h1>
              <p className="text-lg opacity-90">
                Premium vehicle details and financing options
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Vehicle Details */}
          <div className="space-y-6">
            <Card className="shadow-card bg-gradient-card border-0">
              <CardHeader>
                <CardTitle className="text-automotive-dark flex items-center gap-2">
                  <Car className="h-5 w-5" />
                  Vehicle Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-bold text-automotive-dark">
                      {vehicle.year} {vehicle.make} {vehicle.model}
                    </h2>
                    <p className="text-3xl font-bold text-primary mt-2">
                      {formatCurrency(vehicle.price)}
                    </p>
                  </div>
                  <Badge variant="secondary" className="text-lg px-3 py-1">
                    {vehicle.year}
                  </Badge>
                </div>

                <Separator />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 p-2 rounded-lg">
                        <Car className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-automotive-medium">Make</p>
                        <p className="font-semibold text-automotive-dark">
                          {vehicle.make}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 p-2 rounded-lg">
                        <Calendar className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-automotive-medium">Year</p>
                        <p className="font-semibold text-automotive-dark">
                          {vehicle.year}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 p-2 rounded-lg">
                        <Gauge className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-automotive-medium">
                          Mileage
                        </p>
                        <p className="font-semibold text-automotive-dark">
                          {formatMileage(vehicle.mileage)} miles
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 p-2 rounded-lg">
                        <Palette className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-automotive-medium">Color</p>
                        <p className="font-semibold text-automotive-dark">
                          {vehicle.colour}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="bg-primary/5 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <BadgePoundSterling className="h-5 w-5 text-primary" />
                    <span className="font-semibold text-automotive-dark">
                      Price Details
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-primary">
                    {formatCurrency(vehicle.price)}
                  </p>
                  <p className="text-sm text-automotive-medium mt-1">
                    Competitive market pricing • Negotiable • Financing
                    available
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Additional Info */}
            <Card className="shadow-card bg-gradient-card border-0">
              <CardHeader>
                <CardTitle className="text-automotive-dark">
                  Additional Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-automotive-medium">Vehicle ID:</p>
                    <p className="font-mono font-semibold text-automotive-dark">
                      {vehicle.id}
                    </p>
                  </div>
                  <div>
                    <p className="text-automotive-medium">Status:</p>
                    <Badge variant="default" className="bg-success text-white">
                      Available
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Finance Calculator */}
          <div>
            <FinanceCalculator vehiclePrice={vehicle.price} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetail;
