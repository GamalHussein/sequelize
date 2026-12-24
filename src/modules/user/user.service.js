
import { User } from "./user.model.js";


// 1. Signup Service
export const signupService = async (data) => {

    const { name, email, password, role } = data;

    // Check Email
    const existingUser = await User.findOne({
        where: { email }
    });

    if (existingUser) {

        const error = new Error("Email already exists");
        error.statusCode = 409;

        throw error;

    }

    // Build User Instance
    const user = User.build({
        name,
        email,
        password,
        role
    });

    // Save User
    await user.save();

    return user;

};


// 2. Create Or Update User Service
export const createOrUpdateUserService = async (id, data) => {

    const user = await User.findByPk(id);

    if (user) {

        await user.update(data, {
            validate: false
        });

        return user;

    }

    const newUser = await User.create(

        {
            id,
            ...data
        },

        {
            validate: false
        }

    );

    return newUser;

};


// 3. Get User By Email Service
export const getUserByEmailService = async (email) => {

    return await User.findOne({
        where: { email }
    });

};


// 4. Get User By ID Service
export const getUserByIdService = async (id) => {

    return await User.findByPk(id, {

        attributes: {
            exclude: ["role"]
        }

    });

};
