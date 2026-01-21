export enum ApiStatus {
    "loading",
    "ideal",
    "error",
    "success",
}

export interface AnyState {
    data: any;
    status: ApiStatus;
    msg: string;
}

export const initialAnyState: AnyState = {
    data: null,
    status: ApiStatus.ideal,
    msg: "",
};

export const formatDateToDDMMYYYY = (date: string | Date | null | undefined): string => {
    if (!date || isNaN(new Date(date).getTime())) return ""; 
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  };
