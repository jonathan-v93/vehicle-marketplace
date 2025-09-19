import { Vehicle } from "@/types/vehicle";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Car, Gauge, Palette } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface VehicleCardProps {
  vehicle: Vehicle;
}

export const VehicleCard = ({ vehicle }: VehicleCardProps) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/vehicle/${vehicle.id}`);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: "GBP",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatMileage = (mileage: number) => {
    return new Intl.NumberFormat("en-GB").format(mileage);
  };

  return (
    <Card className="shadow-card hover:shadow-hover transition-all duration-300 transform hover:-translate-y-1 bg-gradient-card border-0">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-automotive-dark">
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h3>
            <p className="text-2xl font-bold text-primary mt-1">
              {formatPrice(vehicle.price)}
            </p>
          </div>
          <Badge variant="secondary" className="text-automotive-medium">
            {vehicle.year}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2 text-automotive-medium">
            <Gauge className="h-4 w-4" />
            <span className="text-sm">{formatMileage(vehicle.mileage)} mi</span>
          </div>
          <div className="flex items-center gap-2 text-automotive-medium">
            <Palette className="h-4 w-4" />
            <span className="text-sm">{vehicle.colour}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-automotive-medium">
          <Car className="h-4 w-4" />
          <span className="text-sm">{vehicle.make}</span>
        </div>
      </CardContent>

      <CardFooter>
        <Button
          onClick={handleViewDetails}
          className="w-full bg-gradient-primary hover:opacity-90 transition-opacity"
          size="lg"
        >
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
};
