
type VehicleCardProps = {
  name: string;
  location: string;
  price: number;
  image: string;
};

export default function VehicleCard({
  name,
  location,
  price,
  image,
}: VehicleCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-lg">
      <img src={image} alt={name} className="h-52 w-full object-cover" />
      <div className="p-4">
        <h3 className="text-xl font-semibold">{name}</h3>

        <p className="mt-1 text-gray-500">{location}</p>

        <p className="mt-3 font-bold text-emerald-600">Rs {price}/day</p>
      </div>
    </div>
  );
}
