export const defaultController = async (req, res) => {
    try {
        res.status(200).json({
            success: true,
            message: `Welcome to Cube House.`
        })
    } catch (error) {
        res.status(error.code || 500).json({
            success: false,
            error: error.message || `Error connecting with server.`
        })
    }
}