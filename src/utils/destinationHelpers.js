export function getDestinationCreatorId(destination) {
    if (!destination) return null
    return destination.user_id ?? destination.userId ?? destination.created_by ?? null
}

export function canDeleteDestination(destination, currentUser) {
    if (!destination || !currentUser) return false
    const creatorId = getDestinationCreatorId(destination)
    const userId = currentUser.id ?? currentUser.userId
    if (creatorId == null || userId == null) return false
    return String(creatorId) === String(userId)
}
