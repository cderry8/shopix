const mongoose = require('mongoose');
const User = require("../models/usermodel");


const getAllUsers = async (req, res) => {
    try {

        const users = await User.find().select("-password");
        res.status(200).json({
            success: true,
            message: "fetched all users",
            count: users.length,
            data: users
        })

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
}

module.exports = {
    getAllUsers
}