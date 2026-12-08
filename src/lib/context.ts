import { persistentAtom } from "@nanostores/persistent";
import porvooConfig from "./porvoo-stations.json";
import type { FeatureCollection, MultiPolygon, Polygon } from "geojson";
import type { Map } from "leaflet";
import { atom, computed, onSet } from "nanostores";

import type {
    AdditionalMapGeoLocations,
    CustomStation,
    OpenStreetMap,
    StationCircle,
} from "@/maps/api";
import { extractStationLabel } from "@/maps/geo-utils";
import {
    type DeepPartial,
    type Question,
    type Questions,
    questionSchema,
    questionsSchema,
    type Units,
} from "@/maps/schema";

export const mapGeoLocation = persistentAtom<OpenStreetMap>(
    "mapGeoLocation",
    {
        type: "Feature",
        properties: {
            osm_type: "R",
            osm_id: 37197,
            osm_key: "place",
            osm_value: "city",
            type: "city",
            name: "Porvoo",
            state: "Uusimaa",
            country: "Finland",
            countrycode: "FI",
            extent: [60.4165235, 25.5896469, 60.3524726, 25.7175376],
        },
        geometry: {
            type: "Point",
            coordinates: [60.3930, 25.6650],
        },
    },
    {
        encode: JSON.stringify,
        decode: JSON.parse,
    },
);

export const additionalMapGeoLocations = persistentAtom<
    AdditionalMapGeoLocations[]
>("additionalMapGeoLocations", [], {
    encode: JSON.stringify,
    decode: JSON.parse,
});
const PORVOO_GAME_AREA: FeatureCollection<Polygon> = {
    type: "FeatureCollection",
    features: [{
        type: "Feature",
        properties: { name: "Spelområde – Porvoo/Borgå (alla 302 zoner, 400 m)" },
        geometry: {
            type: "Polygon",
            // Smallest convex boundary enclosing all 302 station circles (400 m radius).
            // Generated from 64-point geodesic circles; all displayed 32-step circles fit inside.
            coordinates: [[
                [25.5823701, 60.3731613],
                [25.5824052, 60.3728087],
                [25.5825101, 60.3724595],
                [25.5826837, 60.3721171],
                [25.5829243, 60.3717847],
                [25.5832297, 60.3714656],
                [25.5835968, 60.3711628],
                [25.6141425, 60.3504739],
                [25.6145676, 60.3501904],
                [25.6150469, 60.3499288],
                [25.6155757, 60.3496918],
                [25.6161489, 60.3494815],
                [25.6167609, 60.3493],
                [25.617406, 60.3491491],
                [25.6180779, 60.3490302],
                [25.6187701, 60.3489444],
                [25.619476, 60.3488926],
                [25.6201887, 60.3488753],
                [25.6209014, 60.3488926],
                [25.6216073, 60.3489444],
                [25.6222995, 60.3490302],
                [25.7196495, 60.3657029],
                [25.7203217, 60.3658218],
                [25.7209671, 60.3659727],
                [25.7215795, 60.3661542],
                [25.722153, 60.3663645],
                [25.722682, 60.3666015],
                [25.7231616, 60.3668631],
                [25.7235869, 60.3671466],
                [25.723954, 60.3674494],
                [25.7242594, 60.3677685],
                [25.7245, 60.3681009],
                [25.7246735, 60.3684433],
                [25.7247784, 60.3687925],
                [25.7248135, 60.3691451],
                [25.7247785, 60.3694977],
                [25.7167822, 60.4022287],
                [25.7166774, 60.4025779],
                [25.7112248, 60.4172251],
                [25.7110512, 60.4175676],
                [25.7108103, 60.4179],
                [25.7105047, 60.4182191],
                [25.7101371, 60.4185219],
                [25.7097111, 60.4188055],
                [25.7092309, 60.4190671],
                [25.7087011, 60.4193042],
                [25.7081267, 60.4195145],
                [25.7075134, 60.419696],
                [25.7068669, 60.4198469],
                [25.7061936, 60.4199659],
                [25.7054999, 60.4200517],
                [25.7047925, 60.4201035],
                [25.7040782, 60.4201208],
                [25.7033639, 60.4201035],
                [25.6341978, 60.418058],
                [25.6334904, 60.4180062],
                [25.6327967, 60.4179204],
                [25.6321235, 60.4178014],
                [25.631477, 60.4176505],
                [25.6308637, 60.417469],
                [25.6302894, 60.4172587],
                [25.6297596, 60.4170216],
                [25.6292794, 60.41676],
                [25.6288535, 60.4164764],
                [25.5991459, 60.3937511],
                [25.5987786, 60.3934483],
                [25.5984732, 60.3931292],
                [25.5829237, 60.374538],
                [25.5826832, 60.3742056],
                [25.5825098, 60.3738631],
                [25.5824051, 60.3735139],
                [25.5823701, 60.3731613],
            ]],
        },
    }],
};

export const permanentOverlay = persistentAtom<FeatureCollection | null>(
    "permanentOverlay-302x400m-hull-v1",
    PORVOO_GAME_AREA,
    {
        encode: JSON.stringify,
        decode: JSON.parse,
    },
);

export const mapGeoJSON = atom<FeatureCollection<
    Polygon | MultiPolygon
> | null>(null);
export const polyGeoJSON = persistentAtom<FeatureCollection<
    Polygon | MultiPolygon
> | null>("polyGeoJSON-302x400m-hull-v1", PORVOO_GAME_AREA, {
    encode: JSON.stringify,
    decode: JSON.parse,
});

export const questions = persistentAtom<Questions>("questions", [], {
    encode: JSON.stringify,
    decode: (x) => questionsSchema.parse(JSON.parse(x)),
});
export const addQuestion = (question: DeepPartial<Question>) =>
    questionModified(questions.get().push(questionSchema.parse(question)));
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const questionModified = (..._: any[]) => {
    if (autoSave.get()) {
        questions.set([...questions.get()]);
    } else {
        triggerLocalRefresh.set(Math.random());
    }
};

export const leafletMapContext = atom<Map | null>(null);

export const defaultUnit = persistentAtom<Units>("defaultUnit", "miles");
export const hiderMode = persistentAtom<
    | false
    | {
          latitude: number;
          longitude: number;
      }
>("isHiderMode", false, {
    encode: JSON.stringify,
    decode: JSON.parse,
});
export const triggerLocalRefresh = atom<number>(0);
export const displayHidingZones = persistentAtom<boolean>(
    "displayHidingZones",
    true,
    {
        encode: JSON.stringify,
        decode: JSON.parse,
    },
);
export const displayHidingZonesOptions = persistentAtom<string[]>(
    "displayHidingZonesOptions",
    [],
    {
        encode: JSON.stringify,
        decode: JSON.parse,
    },
);
export const displayHidingZonesStyle = persistentAtom<
    "zones" | "stations" | "no-overlap" | "no-display"
>("displayHidingZonesStyle", "zones");
export const questionFinishedMapData = atom<any>(null);

export const trainStations = atom<StationCircle[]>([]);
onSet(trainStations, ({ newValue }) => {
    newValue.sort((a, b) => {
        const aName = (extractStationLabel(a.properties) || "") as string;
        const bName = (extractStationLabel(b.properties) || "") as string;
        return aName.localeCompare(bName);
    });
});

export const useCustomStations = persistentAtom<boolean>(
    "useCustomStations",
    true,
    {
        encode: JSON.stringify,
        decode: JSON.parse,
    },
);
export const customStations = persistentAtom<CustomStation[]>(
    "customStations",
    porvooConfig.customStations,
    {
        encode: JSON.stringify,
        decode: JSON.parse,
    },
);
export const mergeDuplicates = persistentAtom<boolean>(
    "removeDuplicates",
    false,
    {
        encode: JSON.stringify,
        decode: JSON.parse,
    },
);
export const includeDefaultStations = persistentAtom<boolean>(
    "includeDefaultStations",
    false,
    {
        encode: JSON.stringify,
        decode: JSON.parse,
    },
);
export const animateMapMovements = persistentAtom<boolean>(
    "animateMapMovements",
    false,
    {
        encode: JSON.stringify,
        decode: JSON.parse,
    },
);
export const hidingRadius = persistentAtom<number>("hidingRadius", 400, {
    encode: JSON.stringify,
    decode: JSON.parse,
});
export const hidingRadiusUnits = persistentAtom<Units>(
    "hidingRadiusUnits",
    "meters",
    {
        encode: JSON.stringify,
        decode: JSON.parse,
    },
);
export const disabledStations = persistentAtom<string[]>(
    "disabledStations",
    [],
    {
        encode: JSON.stringify,
        decode: JSON.parse,
    },
);
export const autoSave = persistentAtom<boolean>("autoSave", true, {
    encode: JSON.stringify,
    decode: JSON.parse,
});
export const save = () => {
    questions.set([...questions.get()]);
    const $hiderMode = hiderMode.get();

    if ($hiderMode !== false) {
        hiderMode.set({ ...$hiderMode });
    }
};

/* Presets for custom questions (savable / sharable / editable) */
export type CustomPreset = {
    id: string;
    name: string;
    type: string;
    data: any;
    createdAt: string;
};

export const customPresets = persistentAtom<CustomPreset[]>(
    "customPresets",
    [],
    {
        encode: JSON.stringify,
        decode: JSON.parse,
    },
);
onSet(customPresets, ({ newValue }) => {
    newValue.sort((a, b) => a.name.localeCompare(b.name));
});

export const saveCustomPreset = (
    preset: Omit<CustomPreset, "id" | "createdAt">,
) => {
    const id =
        typeof crypto !== "undefined" &&
        typeof (crypto as any).randomUUID === "function"
            ? (crypto as any).randomUUID()
            : String(Date.now());
    const p: CustomPreset = {
        ...preset,
        id,
        createdAt: new Date().toISOString(),
    };
    customPresets.set([...customPresets.get(), p]);
    return p;
};

export const updateCustomPreset = (
    id: string,
    updates: Partial<CustomPreset>,
) => {
    customPresets.set(
        customPresets
            .get()
            .map((p) => (p.id === id ? { ...p, ...updates } : p)),
    );
};

export const deleteCustomPreset = (id: string) => {
    customPresets.set(customPresets.get().filter((p) => p.id !== id));
};

export const hidingZone = computed(
    [
        questions,
        polyGeoJSON,
        mapGeoLocation,
        additionalMapGeoLocations,
        disabledStations,
        hidingRadius,
        hidingRadiusUnits,
        displayHidingZonesOptions,
        useCustomStations,
        customStations,
        includeDefaultStations,
        customPresets,
        permanentOverlay,
    ],
    (
        q,
        geo,
        loc,
        altLoc,
        disabledStations,
        radius,
        hidingRadiusUnits,
        zoneOptions,
        useCustom,
        $customStations,
        includeDefault,
        presets,
        $permanentOverlay,
    ) => {
        if (geo !== null) {
            return {
                ...geo,
                questions: q,
                disabledStations: disabledStations,
                hidingRadius: radius,
                hidingRadiusUnits,
                zoneOptions: zoneOptions,
                useCustomStations: useCustom,
                customStations: $customStations,
                includeDefaultStations: includeDefault,
                presets: structuredClone(presets),
                permanentOverlay: $permanentOverlay,
            };
        } else {
            const $loc = structuredClone(loc);
            $loc.properties.isHidingZone = true;
            $loc.properties.questions = q;
            return {
                ...$loc,
                disabledStations: disabledStations,
                hidingRadius: radius,
                hidingRadiusUnits,
                alternateLocations: structuredClone(altLoc),
                zoneOptions: zoneOptions,
                useCustomStations: useCustom,
                customStations: $customStations,
                includeDefaultStations: includeDefault,
                presets: structuredClone(presets),
                permanentOverlay: $permanentOverlay,
            };
        }
    },
);

export const drawingQuestionKey = atom<number>(-1);
export const planningModeEnabled = persistentAtom<boolean>(
    "planningModeEnabled",
    false,
    {
        encode: JSON.stringify,
        decode: JSON.parse,
    },
);
export const autoZoom = persistentAtom<boolean>("autoZoom", true, {
    encode: JSON.stringify,
    decode: JSON.parse,
});

export const isLoading = atom<boolean>(false);

export const baseTileLayer = persistentAtom<
    "voyager" | "light" | "dark" | "transport" | "neighbourhood" | "osmcarto"
>("baseTileLayer", "voyager");
export const thunderforestApiKey = persistentAtom<string>(
    "thunderforestApiKey",
    "",
    {
        encode: (value: string) => value,
        decode: (value: string) => value,
    },
);
export const followMe = persistentAtom<boolean>("followMe", false, {
    encode: JSON.stringify,
    decode: JSON.parse,
});
export const defaultCustomQuestions = persistentAtom<boolean>(
    "defaultCustomQuestions",
    false,
    {
        encode: JSON.stringify,
        decode: JSON.parse,
    },
);

export const pastebinApiKey = persistentAtom<string>("pastebinApiKey", "");
export const alwaysUsePastebin = persistentAtom<boolean>(
    "alwaysUsePastebin",
    false,
    {
        encode: JSON.stringify,
        decode: JSON.parse,
    },
);

export const showTutorial = persistentAtom<boolean>("showTutorials", true, {
    encode: JSON.stringify,
    decode: JSON.parse,
});
export const tutorialStep = atom<number>(0);

export const customInitPreference = persistentAtom<"ask" | "blank" | "prefill">(
    "customInitPreference",
    "ask",
    {
        encode: JSON.stringify,
        decode: JSON.parse,
    },
);

export const allowGooglePlusCodes = persistentAtom<boolean>(
    "allowGooglePlusCodes",
    false,
    {
        encode: JSON.stringify,
        decode: JSON.parse,
    },
);

export const overpassHost = persistentAtom<string>(
    "overpassHost",
    "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
);
export const overpassCustomHost = persistentAtom<string>(
    "overpassCustomHost",
    "",
);
