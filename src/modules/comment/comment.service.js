
import { Comment } from "./comment.model.js";

import { User } from "../user/user.model.js";

import { Post } from "../post/post.model.js";

import { Op } from "sequelize";


// 1. Bulk Create Comments
export const createBulkCommentsService = async (comments) => {

    return await Comment.bulkCreate(comments);

};


// 2. Update Comment
export const updateCommentService = async (commentId, data) => {

    const { userId, content } = data;

    const comment = await Comment.findByPk(commentId);

    if (!comment) {

        const error = new Error("Comment not found");
        error.statusCode = 404;

        throw error;

    }

    if (comment.userId != userId) {

        const error = new Error(
            "You are not authorized to update this comment"
        );

        error.statusCode = 403;

        throw error;

    }

    await comment.update({
        content
    });

    return comment;

};


// 3. Find Or Create Comment
export const findOrCreateCommentService = async (data) => {

    const { postId, userId, content } = data;

    return await Comment.findOrCreate({

        where: {
            postId,
            userId,
            content
        }

    });

};


// 4. Search Comments
export const searchCommentsService = async (word) => {

    const where = {

        content: {
            [Op.like]: `%${word}%`
        }

    };

    const comments = await Comment.findAll({
        where
    });

    const count = await Comment.count({
        where
    });

    return {
        count,
        comments
    };

};


// 5. Get Newest Comments
export const getNewestCommentsService = async (postId) => {

    return await Comment.findAll({

        where: {
            postId
        },

        order: [
            ["createdAt", "DESC"]
        ],

        limit: 3

    });

};


// 6. Get Comment Details
export const getCommentDetailsService = async (id) => {

    return await Comment.findByPk(id, {

        attributes: ["id", "content"],

        include: [

            {
                model: User,
                as: "user",
                attributes: ["id", "name", "email"]
            },

            {
                model: Post,
                as: "post",
                attributes: ["id", "title", "content"]
            }

        ]

    });

};
