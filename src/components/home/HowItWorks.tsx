const steps = [
  {
    number: "01",
    title: "Search Vehicle",
    description: "Find bikes, scooters, cars and jeeps available near you.",
  },
  {
    number: "02",
    title: "Book Instantly",
    description: "Select dates and confirm your booking in minutes.",
  },
  {
    number: "03",
    title: "Enjoy Your Ride",
    description: "Pick up the vehicle and start your journey.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-12 text-center text-3xl font-bold">How It Works</h2>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border p-8 text-center transition hover:-translate-y-2 hover:shadow-lg"
            >
              <div className="mb-4 text-5xl font-bold text-emerald-600">
                {step.number}
              </div>
              <h3 className="mb-3 text-xl font-semibold">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
