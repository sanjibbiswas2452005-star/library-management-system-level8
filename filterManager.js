
import settings from "../config/settings.js";
import { getLocal, saveLocal } from "./storageManager.js";

const defaultFilters = {
    search: "",
    category: "All",
    status: "All"
};

export function getFilters() {
    const filters = getLocal(settings.filterKey, defaultFilters);

    if (!filters || typeof filters !== "object" || Array.isArray(filters)) {
        return { ...defaultFilters };
    }

    return {
        search: typeof filters.search === "string" ? filters.search : "",
        category: typeof filters.category === "string" ? filters.category : "All",
        status: typeof filters.status === "string" ? filters.status : "All"
    };
}

export function saveFilters(filters) {
    return saveLocal(settings.filterKey, filters);
}

export function resetFilters() {
    return saveLocal(settings.filterKey, defaultFilters);
}
