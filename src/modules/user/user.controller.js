
import {
    signupService,
    createOrUpdateUserService,
    getUserByEmailService,
    getUserByIdService
} from "./user.service.js";


// 1. Signup Controller
export const signup = async (req, res, next) => {

    try {

        await signupService(req.body);

        res.status(201).json({
            message: "User added successfully"
        });

    } catch (error) {

        next(error);

    }

};


// 2. Create Or Update Controller
export const createOrUpdateUser = async (req, res, next) => {

    try {

        await createOrUpdateUserService(
            req.params.id,
            req.body
        );

        res.json({
            message: "User created or updated successfully"
        });

    } catch (error) {

        next(error);

    }

};


// 3. Get User By Email Controller
export const getUserByEmail = async (req, res, next) => {

    try {

        const user = await getUserByEmailService(
            req.query.email
        );

        if (!user) {

            return res.status(404).json({
                message: "No user found"
            });

        }

        res.json({
            user
        });

    } catch (error) {

        next(error);

    }

};


// 4. Get User By ID Controller
export const getUserById = async (req, res, next) => {

    try {

        const user = await getUserByIdService(
            req.params.id
        );

        if (!user) {

            return res.status(404).json({
                message: "No user found"
            });

        }

        res.json({
            user
        });

    } catch (error) {

        next(error);

    }

};
