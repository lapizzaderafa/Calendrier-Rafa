// Tarifs partagés par l’estimateur et le formulaire de réservation.
(function(){
"use strict";
// Tarifs événementiels Rafa — montants en dollars.
function calculateEventPrice(guests) {
  const count = Math.max(10, Math.floor(Number(guests) || 10));
  if (count > 60) return null;
  // Approved tiers: guest count, per-person rate in cents, event total in dollars.
  const tiers = [[10,3300,500],[15,3100,650],[20,3000,800],[30,2900,1150],[40,2800,1500],[50,2700,1900],[60,2600,2300]];
  const upper = tiers.findIndex(([n]) => n >= count);
  const [highCount, highRate, highTotal] = tiers[upper];
  const [lowCount, lowRate, lowTotal] = tiers[Math.max(0, upper-1)];
  // Whole-dollar rates and fees; keep the approved tier totals and a rising service fee.
  const fractionFor = n => highCount === lowCount ? 0 : (n-lowCount)/(highCount-lowCount);
  const rateFor = n => Math.round((lowRate+(highRate-lowRate)*fractionFor(n))/100);
  const targetTotalFor = n => Math.round(lowTotal+(highTotal-lowTotal)*fractionFor(n));
  const perPerson = rateFor(count);
  const highFee = highTotal-highCount*(highRate/100);
  let logistics = lowTotal-lowCount*(lowRate/100);
  for (let n = lowCount+1; n <= count; n++) {
    const targetFee = targetTotalFor(n)-n*rateFor(n);
    // Reserve at least one dollar of fee growth for each guest up to the next tier.
    logistics = Math.min(highFee-(highCount-n), Math.max(logistics+1, targetFee));
  }
  return {total: count*perPerson+logistics, perPerson, logistics};
}
const formatCAD = value => new Intl.NumberFormat("fr-CA", {
  minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
  maximumFractionDigits: 2
}).format(value) + " $";

window.RafaPricing = Object.freeze({calculateEventPrice, formatCAD});
})();
