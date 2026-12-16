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
        properties: { name: "Spelområde – Porvoo/Borgå (alla 302 zoner + 200 m marginal)" },
        geometry: {
            type: "Polygon",
            // 600 m geodesic envelope around every station: 400 m hiding radius + 200 m safety margin.
            coordinates: [[
                [25.5787317, 60.3731611],
                [25.5787384, 60.3729727],
                [25.5787584, 60.3727847],
                [25.5787917, 60.372597],
                [25.5788382, 60.3724101],
                [25.5788978, 60.3722241],
                [25.5789706, 60.3720392],
                [25.5790563, 60.3718557],
                [25.579155, 60.3716738],
                [25.5792665, 60.3714937],
                [25.5793905, 60.3713156],
                [25.5795271, 60.3711398],
                [25.579676, 60.3709664],
                [25.5798371, 60.3707957],
                [25.5800101, 60.3706279],
                [25.5801948, 60.3704632],
                [25.5803911, 60.3703018],
                [25.5805986, 60.3701438],
                [25.5808172, 60.3699896],
                [25.6113646, 60.3493007],
                [25.6115937, 60.3491503],
                [25.6118334, 60.3490039],
                [25.6120832, 60.3488618],
                [25.6123428, 60.348724],
                [25.6126121, 60.3485909],
                [25.6128905, 60.3484624],
                [25.6131779, 60.3483389],
                [25.6134738, 60.3482204],
                [25.6137778, 60.3481071],
                [25.6140897, 60.347999],
                [25.614409, 60.3478965],
                [25.6147353, 60.3477995],
                [25.6150683, 60.3477082],
                [25.6154075, 60.3476227],
                [25.6157526, 60.3475431],
                [25.616103, 60.3474695],
                [25.6164584, 60.347402],
                [25.6168184, 60.3473407],
                [25.6171824, 60.3472857],
                [25.6175502, 60.3472369],
                [25.6179211, 60.3471946],
                [25.6182948, 60.3471586],
                [25.6186708, 60.3471292],
                [25.6190487, 60.3471062],
                [25.6194279, 60.3470898],
                [25.6198081, 60.34708],
                [25.6201887, 60.3470767],
                [25.6205693, 60.34708],
                [25.6209495, 60.3470898],
                [25.6213287, 60.3471062],
                [25.6217066, 60.3471292],
                [25.6220826, 60.3471586],
                [25.6224563, 60.3471946],
                [25.6228272, 60.3472369],
                [25.623195, 60.3472857],
                [25.623559, 60.3473407],
                [25.623919, 60.347402],
                [25.7212698, 60.3640747],
                [25.7216254, 60.3641422],
                [25.721976, 60.3642158],
                [25.7223212, 60.3642954],
                [25.7226606, 60.3643809],
                [25.7229937, 60.3644722],
                [25.7233203, 60.3645692],
                [25.7236397, 60.3646717],
                [25.7239517, 60.3647798],
                [25.724256, 60.3648931],
                [25.724552, 60.3650116],
                [25.7248395, 60.3651351],
                [25.7251181, 60.3652636],
                [25.7253875, 60.3653967],
                [25.7256473, 60.3655345],
                [25.7258972, 60.3656766],
                [25.726137, 60.365823],
                [25.7263662, 60.3659734],
                [25.7265848, 60.3661276],
                [25.7267923, 60.3662856],
                [25.7269885, 60.366447],
                [25.7271732, 60.3666117],
                [25.7273462, 60.3667795],
                [25.7275072, 60.3669502],
                [25.7276561, 60.3671236],
                [25.7277927, 60.3672994],
                [25.7279168, 60.3674775],
                [25.7280282, 60.3676576],
                [25.7281268, 60.3678395],
                [25.7282126, 60.368023],
                [25.7282853, 60.3682079],
                [25.728345, 60.3683939],
                [25.7283915, 60.3685808],
                [25.7284247, 60.3687685],
                [25.7284447, 60.3689565],
                [25.7284515, 60.3691449],
                [25.7284449, 60.3693332],
                [25.728425, 60.3695213],
                [25.7283919, 60.3697089],
                [25.7203992, 60.4024399],
                [25.7203528, 60.4026268],
                [25.7202932, 60.4028129],
                [25.7148422, 60.4174601],
                [25.7147695, 60.4176449],
                [25.7146837, 60.4178285],
                [25.714585, 60.4180104],
                [25.7144735, 60.4181905],
                [25.7143494, 60.4183686],
                [25.7142127, 60.4185445],
                [25.7140637, 60.4187178],
                [25.7139025, 60.4188886],
                [25.7137294, 60.4190564],
                [25.7135444, 60.4192211],
                [25.713348, 60.4193826],
                [25.7131402, 60.4195406],
                [25.7129214, 60.4196949],
                [25.7126918, 60.4198453],
                [25.7124518, 60.4199917],
                [25.7122015, 60.4201338],
                [25.7119413, 60.4202716],
                [25.7116716, 60.4204048],
                [25.7113925, 60.4205333],
                [25.7111046, 60.4206568],
                [25.7108081, 60.4207754],
                [25.7105034, 60.4208887],
                [25.7101909, 60.4209968],
                [25.7098709, 60.4210994],
                [25.7095439, 60.4211964],
                [25.7092102, 60.4212877],
                [25.7088702, 60.4213732],
                [25.7085244, 60.4214528],
                [25.7081732, 60.4215264],
                [25.707817, 60.421594],
                [25.7074562, 60.4216553],
                [25.7070913, 60.4217104],
                [25.7067228, 60.4217591],
                [25.706351, 60.4218015],
                [25.7059764, 60.4218374],
                [25.7055996, 60.4218669],
                [25.7052209, 60.4218899],
                [25.7048407, 60.4219063],
                [25.7044597, 60.4219161],
                [25.7040782, 60.4219194],
                [25.7036967, 60.4219161],
                [25.7033157, 60.4219063],
                [25.6341495, 60.4198608],
                [25.6337694, 60.4198444],
                [25.6333907, 60.4198214],
                [25.6330139, 60.4197919],
                [25.6326394, 60.419756],
                [25.6322676, 60.4197136],
                [25.6318991, 60.4196649],
                [25.6315342, 60.4196098],
                [25.6311735, 60.4195485],
                [25.6308173, 60.4194809],
                [25.6304661, 60.4194073],
                [25.6301203, 60.4193277],
                [25.6297804, 60.4192422],
                [25.6294467, 60.4191509],
                [25.6291197, 60.4190539],
                [25.6287997, 60.4189513],
                [25.6284872, 60.4188432],
                [25.6281825, 60.4187299],
                [25.627886, 60.4186113],
                [25.6275981, 60.4184878],
                [25.6273191, 60.4183593],
                [25.6270494, 60.4182261],
                [25.6267892, 60.4180883],
                [25.626539, 60.4179462],
                [25.6262989, 60.4177998],
                [25.6260693, 60.4176494],
                [25.6258506, 60.4174951],
                [25.6256428, 60.4173371],
                [25.5959375, 60.3946118],
                [25.5957412, 60.3944503],
                [25.5955564, 60.3942856],
                [25.5953834, 60.3941178],
                [25.5952223, 60.393947],
                [25.5950734, 60.3937737],
                [25.5795259, 60.3751825],
                [25.5793894, 60.3750066],
                [25.5792654, 60.3748285],
                [25.5791541, 60.3746484],
                [25.5790555, 60.3744665],
                [25.5789699, 60.3742829],
                [25.5788972, 60.3740981],
                [25.5788377, 60.373912],
                [25.5787913, 60.3737251],
                [25.5787582, 60.3735375],
                [25.5787383, 60.3733494],
                [25.5787317, 60.3731611],
            ]],
        },
    }],
};

export const permanentOverlay = persistentAtom<FeatureCollection | null>(
    "permanentOverlay-302x400m-hull-v2-200m",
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
> | null>("polyGeoJSON-302x400m-hull-v2-200m", PORVOO_GAME_AREA, {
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

export const defaultUnit = persistentAtom<Units>("defaultUnit-porvoo-v2", "meters");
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
    "customStations-porvoo-dedup-v1",
    porvooConfig.customStations,
    {
        encode: JSON.stringify,
        decode: JSON.parse,
    },
);
export const mergeDuplicates = persistentAtom<boolean>(
    "removeDuplicates-porvoo-v2",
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
