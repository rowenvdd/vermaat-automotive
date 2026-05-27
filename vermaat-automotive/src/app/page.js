export default function VermaatAutomotiveDashboard() {
  const stats = [
    { title: 'Openstaande Verzuimaanvragen', value: '4' },
    { title: 'Auto’s in Stalling', value: '17' },
    { title: 'Beschikbare Vervangende Auto’s', value: '6' },
    { title: 'Auto’s Vandaag Opgehaald', value: '3' },
  ];

  const storageCars = [
    { plate: 'K-482-TR', days: 12, status: 'Wacht op BCA' },
    { plate: 'P-992-LV', days: 4, status: 'Wacht op BCA' },
    { plate: 'Z-113-ND', days: 18, status: 'Spoed ophalen' },
  ];

  const replacementCars = [
    { plate: 'R-221-JK', customer: 'Jan de Vries', returnDate: '29 mei 2026' },
    { plate: 'S-882-TN', customer: 'Fatima El Amrani', returnDate: '31 mei 2026' },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">
      <div className="max-w-7xl mx-auto space-y-8">

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold">Vermaat Automotive</h1>
            <p className="text-zinc-400 mt-2">Intern medewerkers dashboard</p>
          </div>

          <div className="bg-zinc-900 px-4 py-3 rounded-2xl border border-zinc-800">
            <p className="text-sm text-zinc-400">Ingelogd als</p>
            <p className="font-semibold">Medewerker</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-lg"
            >
              <p className="text-zinc-400 text-sm">{stat.title}</p>
              <h2 className="text-4xl font-bold mt-3">{stat.value}</h2>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          <div className="xl:col-span-2 bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">Ingekochte Auto’s</h2>
                <p className="text-zinc-400">Overzicht van auto’s die wachten op BCA</p>
              </div>

              <button className="bg-white text-black px-5 py-3 rounded-2xl font-semibold hover:opacity-90 transition">
                Auto Registreren
              </button>
            </div>

            <div className="space-y-4">
              {storageCars.map((car, index) => (
                <div
                  key={index}
                  className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                >
                  <div>
                    <h3 className="text-xl font-semibold">{car.plate}</h3>
                    <p className="text-zinc-400">{car.days} dagen gestald</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="bg-amber-500/20 text-amber-300 px-4 py-2 rounded-xl text-sm">
                      {car.status}
                    </span>

                    <button className="bg-green-600 px-4 py-2 rounded-xl hover:opacity-90">
                      Opgehaald
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <h2 className="text-2xl font-bold mb-2">Verzuim Aanvragen</h2>
            <p className="text-zinc-400 mb-6">
              Vraag eenvoudig verlof of verzuim aan.
            </p>

            <div className="space-y-4">
              <input
                className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-4 py-3"
                placeholder="Naam medewerker"
              />

              <select className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-4 py-3">
                <option>Type aanvraag</option>
                <option>Ziekmelding</option>
                <option>Vakantie</option>
                <option>Bijzonder verlof</option>
              </select>

              <input
                type="date"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-4 py-3"
              />

              <textarea
                className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-4 py-3 h-24"
                placeholder="Opmerking"
              />

              <button className="w-full bg-white text-black py-3 rounded-2xl font-semibold hover:opacity-90 transition">
                Aanvraag Verzenden
              </button>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold">Vervangende Auto’s</h2>
              <p className="text-zinc-400">Uitgegeven leenauto’s</p>
            </div>

            <button className="bg-white text-black px-5 py-3 rounded-2xl font-semibold hover:opacity-90 transition">
              Nieuwe Uitgifte
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {replacementCars.map((car, index) => (
              <div
                key={index}
                className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold">{car.plate}</h3>
                    <p className="text-zinc-400 mt-1">{car.customer}</p>
                  </div>

                  <span className="bg-blue-500/20 text-blue-300 px-4 py-2 rounded-xl text-sm">
                    Uitgegeven
                  </span>
                </div>

                <div className="mt-5 space-y-2 text-sm text-zinc-300">
                  <p>Retourdatum: {car.returnDate}</p>
                  <p>Schadeformulier ingevuld</p>
                </div>

                <div className="flex gap-3 mt-5">
                  <button className="flex-1 bg-zinc-800 py-3 rounded-xl hover:bg-zinc-700 transition">
                    Formulier Bekijken
                  </button>

                  <button className="flex-1 bg-green-600 py-3 rounded-xl hover:opacity-90 transition">
                    Innemen
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

