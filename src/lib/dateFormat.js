export const dateFormat = (date) => {
    if (!date) return "N/A"

    const d = new Date(date)

    if (isNaN(d.getTime())) return "Invalid Date"

    return d.toLocaleDateString("en-US", {
        weekday: "short",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "numeric"
    })
}