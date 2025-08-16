const isFieldEmpty = (field) => {
    return !(field && field.trim() !== "")
}

module.exports = isFieldEmpty