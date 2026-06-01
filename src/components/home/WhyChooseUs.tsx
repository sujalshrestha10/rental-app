export default function WhyChooseUs() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-12 text-center text-3xl font-bold">
          Why Choose Sawari Sathi?
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow">
            <h3 className="mb-3 text-xl font-semibold">
              🛡️ Verified Owners
            </h3>

            <p className="text-gray-600">
              Every vehicle owner goes through a verification process.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow">
            <h3 className="mb-3 text-xl font-semibold">
              💰 Affordable Pricing
            </h3>

            <p className="text-gray-600">
              Rent directly from owners without unnecessary middlemen.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow">
            <h3 className="mb-3 text-xl font-semibold">
              ⚡ Instant Booking
            </h3>

            <p className="text-gray-600">
              Book your vehicle quickly and easily.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}