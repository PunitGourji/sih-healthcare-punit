export interface Medicine {
  id: number| string;
  name: string;
  pharmacy: string;
  available: boolean;

  // Added optional fields
  doctor?: string;          // doctor who prescribed it
  nearestStore?: string;    // nearest medical store
  price?: number;           // price of medicine
}

// Mock search function for medicines
export const searchMedicineMock = async (query: string): Promise<Medicine[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const data: Medicine[] = [
        { id: 1, name: "Paracetamol", pharmacy: "City Medicos", available: true, doctor: "Dr. Smith", nearestStore: "City Medicos", price: 2.5 },
        { id: 2, name: "Ibuprofen", pharmacy: "Health Plus", available: false, doctor: "Dr. Adams", nearestStore: "Health Plus", price: 3.0 },
        { id: 3, name: "Amoxicillin", pharmacy: "Wellness Pharmacy", available: true, nearestStore: "Wellness Pharmacy", price: 4.5 },
        { id: 4, name: "Cetirizine", pharmacy: "Care Pharmacy", available: true, doctor: "Dr. John", nearestStore: "Care Pharmacy", price: 1.8 },
      ];

      resolve(
        data.filter((m) =>
          m.name.toLowerCase().includes(query.toLowerCase())
        )
      );
    }, 800);
  });
};
