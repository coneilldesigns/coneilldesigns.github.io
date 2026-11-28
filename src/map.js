import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import countryAtlas from "world-atlas/countries-110m.json";

const TORONTO = [-79.3832, 43.6532];
const WIDTH = 1000;
const HEIGHT = 500;
const HIDDEN = new Set(["010", "260"]);

export function renderWorldMap(svg) {
  const world = feature(countryAtlas, countryAtlas.objects.countries);
  const land = {
    type: "FeatureCollection",
    features: world.features.filter((country) => !HIDDEN.has(String(country.id))),
  };
  const projection = geoNaturalEarth1().fitExtent(
    [
      [16, 16],
      [WIDTH - 16, HEIGHT - 16],
    ],
    land
  );
  const path = geoPath(projection);

  const landPath = svg.querySelector("[data-geo-land]");
  const pin = svg.querySelector("[data-geo-pin]");
  if (!landPath || !pin) return;

  landPath.setAttribute("d", path(land));

  const point = projection(TORONTO);
  if (!point) return;
  pin.setAttribute("transform", `translate(${point[0]} ${point[1]})`);
  svg.classList.add("is-ready");
}
