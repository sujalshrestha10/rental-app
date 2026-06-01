import VehicleCard from "../card/VehicleCard";
import { vehicles } from "../../data/vehicles";

export default function FeaturedVehicles() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <h2 className="mb-8 text-3xl font-bold">Featured Vehicles</h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {vehicles.map((vehicle) => (
          <VehicleCard
            key={vehicle.id}
            name={vehicle.name}
            location={vehicle.location}
            price={vehicle.price}
            image={vehicle.image}
          />
        ))}
      </div>
    </section>
  );
}
