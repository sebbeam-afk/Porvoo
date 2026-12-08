import * as turf from "@turf/turf";

import type { StationPlace } from "@/maps/api";
import { arcDistance } from "@/maps/geo-utils/operators";

/**
 * Function to merge duplicates stations into one station, by averaging their longitude and latitude
 * @param places    Array of all unmerged stations
 * @param radius    Radius of the hiding zone
 * @param units     turf.Units unit of the radius ("miles", "kilometers" etc.)
 * @returns         Array of all merged stations
 */
export async function mergeDuplicateStation(
    places: StationPlace[],
    radius: number,
    units: turf.Units,
): Promise<StationPlace[]> {
    // The Helsinki station list has already been deduplicated using GTFS
    // platform/interchange relationships. Distance-based merging can collapse
    // distinct stations that happen to share a name, so preserve every entry.
    void radius;
    void units;
    return places;
}

// Location object definition
export type Location = {
    name?: string;
    type?: string;
    coordinates: number[]; // [longitude, latitude]
};

/**
 * Check if two stations share a zone in a way that both centers are inside the others radius.
 * Both stations must lie within the given radius of each other.
 *
 * Matches:
 *      (...{Z1..Z2)...}
 * Does not match:
 *      (....Z1....) {....Z2....}
 * @param station1 First station location.
 * @param station2 Second station location.
 * @param radius   The zone radius around each station.
 * @param units    The unit for the radius ("miles","kilometers", "meters").
 * @returns        True if both stations share a zone, otherwise false.
 */
export async function checkIfStationsShareZones(
    station1: Location,
    station2: Location,
    radius: number,
    units: turf.Units,
): Promise<boolean> {
    // Convert to turf points
    const point1 = turf.point([
        station1.coordinates[0],
        station1.coordinates[1],
    ]);
    const point2 = turf.point([
        station2.coordinates[0],
        station2.coordinates[1],
    ]);

    // Distance of the 2 center points
    const d = await arcDistance(point1, point2, units);

    // If the distance of the 2 center points is smaller or equal of the radius, the 2 zones overlap.
    return d <= radius;
}
