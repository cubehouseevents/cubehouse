import User from '../model/user.model.js';

export const createUser = async (req, res) => {
    try {
        console.log("create user reached")
        const { username, name, email, phone } = req.body;

        if (!username || !email || !phone || !name) {
            return res.status(400).json({
                success: false,
                message: `All fields are required.\nPlease provide username, name, email and phone details.`
            })
        }

        const user = new User({
            username,
            name,
            phone,
            email
        })

        const save = await user.save();

        if (!save) {
            return res.status(500).json({
                success: false,
                message: `Error registering user.`
            })
        }

        res.status(201).json({
            success: true,
            message: `User ${save.username} registered successfully`,
            data: save
        })

    } catch (error) {
        if (error.code === 11000) {
            const field = Object.keys(error.keyPattern ?? {})[0];

            const message = {
                username: `Username is already registered`,
                email: 'Email is already registered',
                phone: `Phone is already registered.`
            }

            return res.status(409).json({
                success: false,
                field,
                message: message[field] ?? `${field} is aleady registered`
            })
        }

        res.status(500).json({
            success: false,
            message: error.message || `Error registering user.`
        })
    }
}

export const getVerifiedUserByUsername = async (req, res) => {
    try {
        const { username } = req.params;

        if (!username) {
            return res.status(404).json({
                success: false,
                message: `Username is missing.`
            })
        }

        const user = await User.findOne({ username });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: `${username} does not exist`
            })
        }

        res.status(200).json({
            success: true,
            message: `User found successfully`,
            data: user
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || `Error fetching user.`
        })
    }
}

export const getVerifiedUsers = async (req, res) => {
    try {
        const users = await User.find({ emailVerified: true }, userListFields).populate(avatarPopulation);

        if (!users || users.length == 0) {
            return res.status(404).json({
                success: false,
                message: `No users found`
            })
        }

        res.status(200).json({
            success: true,
            message: 'All users fetched successfully',
            data: users
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || `Error fetching users.`
        })
    }
}

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}, userListFields).populate(avatarPopulation);

        res.status(200).json({
            success: true,
            count: users.length,
            data: users
        })
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || `Error fetching users.`
        })
    }
}
