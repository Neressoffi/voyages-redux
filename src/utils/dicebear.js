export function getDiceBearAvatar(seed) {
    const value = seed || "default"
    return `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(value)}`
}
