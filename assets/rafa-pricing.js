// Tarifs partagés par l’estimateur et le formulaire de réservation.
(function(){
"use strict";
// Tarifs événementiels Rafa — montants avant taxes.
function calculateEventPrice(guests) {
  const count = Math.max(10, Math.floor(Number(guests) || 10));
  if (count > 60) return null;
  // Approved tiers: guest count, per-person rate in cents, event total in dollars.
  const tiers = [[10,3300,500],[15,3100,650],[20,3000,800],[30,2900,1150],[40,2800,1500],[50,2700,1900],[60,2600,2300]];
  const upper = tiers.findIndex(([n]) => n >= count);
  const [highCount, highRate, highTotal] = tiers[upper];
  const [lowCount, lowRate, lowTotal] = tiers[Math.max(0, upper-1)];
  const fraction = highCount === lowCount ? 0 : (count-lowCount)/(highCount-lowCount);
  const personCents = Math.round(lowRate+(highRate-lowRate)*fraction);
  const total = Math.round(lowTotal+(highTotal-lowTotal)*fraction);
  return {total, perPerson: personCents/100, logistics: (total*100-count*personCents)/100};
}
const formatCAD = value => new Intl.NumberFormat("fr-CA", {
  minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
  maximumFractionDigits: 2
}).format(value) + " $";

window.RafaPricing = Object.freeze({calculateEventPrice, formatCAD});
})();
