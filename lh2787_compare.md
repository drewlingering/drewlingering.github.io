I've now calculated **climb, cruise and descent separately**, rather than treating the whole journey as cruise.

The result is encouraging: **approximately 11,000 km range, 30% less onboard energy than the 787, and only about 3% additional net primary energy under our optimistic ground-production assumptions.**

That's considerably better than our previous estimate.
## 1. Aircraft configuration: unchanged
- 290 passengers.

- Exactly double the 787's original total fuel-tank volume.

- **17.9 tonnes LH₂ capacity.**

- Geometrically scaled wings, with 59% greater area.

- Advanced composite construction and conformal cryogenic tanks.

- 65% net cruise propulsion efficiency.

- Slower climb and cruise.

- Higher cruising altitude.

- **2.9 tonnes LH₂ reserve**, matching the previously agreed 348 GJ reserve for the 787.

For now, I've retained our conservative **30% whole-aircraft cruise drag penalty**, rather than inventing additional aerodynamic savings.
## 2. Separate flight-phase calculations
The Boeing 787-9's published cruise speed is approximately 900 km/h. [[aviationstream.com]](https://aviationstream.com/aircraft/boeing-commercial-airplanes/boeing-787-9/)

For the hydrogen aircraft, we're using 800 km/h.

The model uses illustrative climb and descent schedules. These are engineering assumptions, not measured flight-performance data.
### Climb


| Parameter | Boeing 787 | Hydrogen aircraft |
| --- | ---: | ---: |
| Duration | 25 min | 50 min |
| Horizontal distance | 250 km | 400 km |
| Fuel consumed | 3.0 t | 1.0 t |
| Fuel energy | 129 GJ | 120 GJ |
The hydrogen aircraft climbs more slowly and spends longer in denser air.

I've allowed for that through its longer climb and assumed climb fuel consumption, rather than applying cruise efficiency to the climb.

Climb performance fundamentally depends on excess propulsive power. [[nasa.gov]](https://www.nasa.gov/aeronautics/aeronautics-stem/bga/forces-in-a-climb/)
### Cruise


| Parameter | Boeing 787 | Hydrogen aircraft |
| --- | ---: | ---: |
| Cruise speed | 900 km/h | 800 km/h |
| Propulsion efficiency | 35% | 65% |
| Fuel consumption | 5.36 kg/km | **1.35 kg/km** |
The hydrogen aircraft's cruise fuel consumption is calculated using its 65% efficiency, the kerosene reference efficiency and our 30% drag penalty.

**This is where the hydrogen aircraft gains most of its energy advantage.**
### Descent


| Parameter | Boeing 787 | Hydrogen aircraft |
| --- | ---: | ---: |
| Duration | 25 min | 23 min |
| Distance | 200 km | 230 km |
| Fuel consumed | 500 kg | **80 kg** |
| Fuel energy | 21.5 GJ | 9.6 GJ |
I've assumed a largely unpowered hydrogen-electric descent, with limited fuel-cell operation for auxiliary loads and propulsion where required.

The 787 continues consuming fuel at low engine thrust. Published research confirms that descent fuel consumption varies significantly with engine operation and flight trajectory. [[cambridge.org]](https://www.cambridge.org/core/journals/aeronautical-journal/article/aircraft-descent-performance-based-on-flight-data/8043F30AB718DB4A7B071925A8B2A92F)

The 80 kg hydrogen allowance is provisional, not a demonstrated aircraft requirement.

---
## 3. Now calculate the maximum journey
**We keep your full 17.9-tonne capacity and land with exactly 2.9 tonnes.**

That leaves:

**15 tonnes hydrogen available for the journey.**

Using the three separate flight phases gives:

| Result | Boeing 787 | Hydrogen aircraft |
| --- | ---: | ---: |
| **Journey** | **10,975 km** | **10,975 km** |
| Climb fuel | 3.00 t | 1.00 t |
| Cruise fuel | 56.46 t | 13.92 t |
| Descent fuel | 0.50 t | 0.08 t |
| **Total fuel consumed** | **59.96 t** | **15.00 t** |
| Fuel energy consumed | 2,578 GJ | 1,800 GJ |
| Flight duration | 12h 32m | 14h 09m |
| **Additional journey time** |  | **97 minutes** |
These figures are the outputs of our simplified model, not validated aircraft performance predictions.
### The important result
**30.2% less onboard fuel energy.**

And approximately **97 minutes additional flying time**.

That's a much stronger proposition than the previous 19.5% aircraft energy saving.

---
## 4. What happens to our complete energy balance?
For the 15 tonnes of hydrogen consumed:

| Energy balance | GJ |
| --- | ---: |
| Methane feedstock input | 3,000 |
| DCFC electrical output | 1,181 |
| Waste-heat recovery output | 59 |
| Hydrogen processing, liquefaction and CO₂ compression | 887 |
| **Surplus electricity available** | **353** |
| **Net methane energy after electricity credit** | **2,647** |
The ground figures retain our earlier optimistic assumptions: 80% DCFC electrical efficiency, 10 kWh/kg liquefaction and theoretical-minimum pyrolysis energy.
### Compare with the 787
- **787 onboard energy:** 2,578 GJ

- **Hydrogen production net energy:** 2,647 GJ

Difference:

**69 GJ, or just 2.7% additional energy.**

That's a major improvement over our earlier 18.4% estimate.

But this comparison credits exported electricity and excludes real-world processing losses, methane leakage and kerosene refining. It is not yet a validated lifecycle EROEI.

---
## 5. Are the enlarged wings helping?
Geometric scaling gives:

- 59% additional wing area.

- 26% greater wingspan.

- Unchanged aspect ratio.

At equal aircraft weight and dynamic pressure, the increased wingspan reduces induced drag by approximately 37%, assuming unchanged span efficiency.

NASA's induced-drag relationship supports this scaling. [[nasa.gov]](https://www.nasa.gov/aeronautics/aeronautics-stem/bga/induced-drag-coefficient/)

**I have not credited that potential saving separately**, because our assumed 30% overall drag penalty has not yet been decomposed into parasite and induced drag.

Nor have I added an unverified benefit from the higher cruising altitude.

Both could improve the result, but aircraft mass and fuel-cell air-compression requirements must also be accounted for.
## 6. My verdict
Craig, we now have a better first approximation.

| Your objective | Current result |
| --- | --- |
| Genuine long-haul capability | **Approximately 11,000 km** |
| Equal reserve fuel energy | Yes, by assumption |
| Passenger journey-time penalty | **97 minutes** |
| Reduced onboard energy consumption | **30.2%** |
| Additional net primary energy | **2.7%** |
| Operational CO₂ exhaust | Zero |
| Fossil carbon sequestration | Included in the concept |
### Two important qualifications
**First:** The climb and descent fuel allowances are provisional. They still require checking against realistic aircraft mass, lift-to-drag ratio and available propulsion power.

**Second:** We haven't established whether the enlarged structure, cryogenic systems and multimegawatt fuel-cell installation meet the necessary aircraft weight budget. That could materially change the range.
### Bottom line
**The separate flight-phase model moves your design from approximately 9,450 km to 10,975 km while substantially improving the estimated energy comparison.**

The biggest improvement comes from applying your 65% cruise efficiency properly over a realistic long-haul cruise segment.

**We're now within about 3% of the conventional aircraft's primary-energy budget, on our optimistic assumptions.** That is encouraging, but we need to validate the aircraft's drag and mass before treating it as a defensible engineering result.
