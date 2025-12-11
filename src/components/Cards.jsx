const Cards = () => {

  const arr = [
    {
      id: 1,
      img: "./1.jpeg",
      PlacesToVisit: "Tropical Island Retreat",
      package: "7 nights, all-inclusive, private beach and water-sports included",
      Price: "24,999",
    },
    {
      id: 2,
      img: "./2.jpeg",
      PlacesToVisit: "City Lights Weekend",
      package: "3 nights boutique hotel, city tour and dining vouchers",
      Price: "29,499",
    },
    {
      id: 3,
      img: "./3.jpeg",
      PlacesToVisit: "Mountain Adventure",
      package: "5 days trek, guided camps, and local cultural experiences",
      Price: "31,999",
    },
  ];

  return (
    <>
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6 p-6">

        {arr.map((e) => (
          <div
            key={e.id}
            className="bg-white rounded-lg shadow p-4">
            <img
              src={e.img}
              alt={e.PlacesToVisit}
              className="w-full h-40 object-cover rounded-md"/>
            <h2 className="mt-4 text-lg font-semibold text-slate-800">
              {e.PlacesToVisit}
            </h2>
            <p className="text-sm text-slate-600 mt-2">{e.package}</p>
            <div className="mt-4 flex justify-between items-center">
              <p className="text-lg font-bold text-rose-600">{e.Price}</p>

              <button className="px-4 py-2 bg-rose-500 text-white rounded hover:bg-rose-600 transition">
                Book
              </button>
            </div>
          </div>
        ))}

      </div>
    </>
  );
};

export default Cards;
