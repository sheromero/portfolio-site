type SaleTypeMap = { [key: string]: string };
type PriceTypeMap = { [key: string]: string };
type TransmissionMap = { [key: string]: string };
type DriveMap = { [key: string]: string };
type FuelMap = { [key: string]: string };

const nicheName: string = "X";

export const saleTypeMap: SaleTypeMap = {
    "Grays": "G",
    "Pickles Live": "P",
};

export const priceTypeMap: PriceTypeMap = {
    "IF": "REF",
    "referred (Max Bid)": "REF",
    "NOSALE": "NOSALE",
    "SOLD": "SOLD",
    "sold (Max Bid)": "SOLD",
};

const autoName: string = "A";
const manualName: string = "M";
export const transmissionMap: TransmissionMap = {
    "3 auto": autoName,
    "4-speed toploader": manualName,
    "amt": nicheName,
    "auto": autoName,
    "auto cvt 4wd": autoName,
    "automatic": autoName,
    "automatic - 4 speed": autoName,
    "automatic - 5 speed": autoName,
    "automatic - 6 speed": autoName,
    "automatic - 7 speed": autoName,
    "automatic - 8 speed": autoName,
    "clutchless manual": manualName,
    "column shift": nicheName,
    "cvt": autoName,
    "direct drive": nicheName,
    "manual": manualName,
    "manual - 4 speed": manualName,
    "manual - 5 speed": manualName,
    "manual - 6 speed": manualName,
    "manual - column shift manual": manualName,
    "manualised automatic": nicheName,
    "maunal": manualName,
    "unknown": nicheName,
    "n/a": nicheName,
};

const fourWDName: string = "4WD";
const FWDName: string = "FWD";
const RWDName: string = "RWD";
export const driveMap: DriveMap = {
    "4x4": fourWDName,
    "4x4 constant": fourWDName,
    "4x4 dual range": fourWDName,
    "4x4 on demand": fourWDName,
    "four wheel drive": fourWDName,
    "front wheel drive": FWDName,
    "rear wheel drive": RWDName,
};

const dieselName: string = "D";
const petrolName: string = "P";
const LPGName: string = "LPG";
const LPGPetrolName: string = "LPG/P";
const LPGDieselName: string = "LPG/D";
const hybridName: string = "H";
const electricName: string = "E";
export const fuelMap: FuelMap = {
    "diesel": dieselName,
    "dual fuel": LPGPetrolName,
    "dual fuel (lpg & petrol)": LPGPetrolName,
    "dual fuel (lpg/diesel)": LPGDieselName,
    "e85 only": petrolName,
    "e85 petrol only": petrolName,
    "electric": electricName,
    "gas": petrolName,
    "hybrid": hybridName,
    "lpg": LPGName,
    "lpg only": LPGName,
    "petrol": petrolName,
    "petrol - premium ulp": petrolName,
    "petrol - unleaded ulp": petrolName,
    "petrol or lpg (dual)": LPGPetrolName,
    "premium unleaded": petrolName,
    "turbo diesel": dieselName,
    "turbo petrol": petrolName,
    "two stroke petrol": petrolName,
};
