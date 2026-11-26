// Shared catalog filtering — ONE implementation used by the Catalog page,
// by saved searches (their live match counts) and by the saved-search alert
// check in AppContext, so a saved search can never drift from what the
// catalog itself would show for the same criteria.
//
// The estimated monthly instalment convention is the same one the car
// cards display: price ÷ 49, labelled "estimated" wherever it is shown.
export const monthlyOf = (car) => Math.round(car.price / 49);

export function filterCars(cars, f = {}) {
  const q = String(f.q || '').trim().toLowerCase();
  return cars.filter((c) =>
    (!f.cond || f.cond === 'all' || c.condition === f.cond) &&
    (!f.brand || f.brand === 'all' || c.brand === f.brand) &&
    (!f.maxPrice || c.price <= Number(f.maxPrice)) &&
    (!f.minRange || c.rangeKm >= Number(f.minRange)) &&
    (!f.maxMonthly || monthlyOf(c) <= Number(f.maxMonthly)) &&
    (!q || `${c.name} ${c.brand}`.toLowerCase().includes(q)));
}

export default filterCars;
