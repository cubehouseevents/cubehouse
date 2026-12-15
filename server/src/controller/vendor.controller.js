import Vendor from "../model/vendor.model.js";;

export const createVendor = async (req, res) => {
    try {
        const { vendorname, name, email, phone } = req.body;

        if (!vendorname || !name || !email || !phone) {
            return res.status(400).json({
                success: false,
                message: `All fields are required.\nPlease provide vendorname, name, email and phone details.`
            })
        }

        const vendor = new Vendor({
            vendorname,
            name,
            phone,
            email
        })

        const save = await vendor.save();

        if (!save) {
            return res.status(500).json({
                success: false,
                message: `Error onboarding vendor.`
            })
        }

        res.status(201).json({
            success: true,
            message: `Vendor ${save.vendorname} registered successfully.`,
            data: save
        })

    } catch (error) {
        if (error.code === 11000) {
            const field = Object.keys(error.keyPattern ?? {})[0];

            const message = {
                vendorname: `Vendor already exists.`,
                email: `Phone already registered for vendor.`,
                phone: `Phone is already registered with vendor.`
            }

            return res.status(409).json({
                success: false,
                field,
                message: message[field] ?? `${field} is already registered`
            })
        }

        res.status(500).json({
            success: false,
            message: `Internal server error.`
        })
    }
}

export const getVerifiedVendorByVendorname = async (req, res) => {
    try {

    } catch (error) {
        
    }
}