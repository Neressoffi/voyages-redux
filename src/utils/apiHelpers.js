export function normalizeList(data, keys = []) {
    if (Array.isArray(data)) return data
    if (!data || typeof data !== "object") return []
    for (const key of keys) {
        if (Array.isArray(data[key])) return data[key]
    }
    return []
}

export function getRegionLabel(destination) {
    if (!destination) return ""
    if (typeof destination.region === "string") return destination.region
    if (destination.region_name) return destination.region_name
    if (destination.region?.name) return destination.region.name
    return ""
}
