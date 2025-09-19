import { Vehicle, FinanceQuote, SortField, SortOrder } from '@/types/vehicle';
import { vehicles } from '@/data/vehicles';

const MOCK_DELAY = 800; // Simulate API call delay

export const vehicleService = {
  // Fetch all vehicles with optional filtering and sorting
  async getVehicles(
    searchTerm?: string,
    sortField?: SortField,
    sortOrder: SortOrder = 'asc'
  ): Promise<Vehicle[]> {
    await new Promise(resolve => setTimeout(resolve, MOCK_DELAY));
    
    let filteredVehicles = [...vehicles];
    
    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filteredVehicles = filteredVehicles.filter(vehicle =>
        vehicle.make.toLowerCase().includes(term) ||
        vehicle.model.toLowerCase().includes(term) ||
        vehicle.colour.toLowerCase().includes(term)
      );
    }
    
    // Apply sorting
    if (sortField) {
      filteredVehicles.sort((a, b) => {
        const aValue = a[sortField];
        const bValue = b[sortField];
        
        if (sortOrder === 'asc') {
          return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
        } else {
          return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
        }
      });
    }
    
    return filteredVehicles;
  },

  // Fetch a single vehicle by ID
  async getVehicle(id: string): Promise<Vehicle | null> {
    await new Promise(resolve => setTimeout(resolve, MOCK_DELAY));
    
    const vehicle = vehicles.find(v => v.id === id);
    return vehicle || null;
  },

  // Calculate finance quote for a vehicle
  async calculateFinance(
    vehiclePrice: number,
    deposit: number,
    term: number
  ): Promise<FinanceQuote> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const totalAmountOfCredit = vehiclePrice - deposit;
    const monthlyPayment = totalAmountOfCredit / term;
    
    return {
      onTheRoadPrice: vehiclePrice,
      totalDeposit: deposit,
      totalAmountOfCredit,
      numberOfMonthlyPayments: term,
      monthlyPayment: Math.round(monthlyPayment * 100) / 100, // Round to 2 decimal places
    };
  }
};