
import { Post } from "./post.model.js";

import { User } from "../user/user.model.js";

import { Comment } from "../comment/comment.model.js";

import { sequelize } from "../../DB/Connection.Db.js";


// 1. Create Post Service
export const createPostService = async (data) => {

    const { title, content, userId } = data;

    const post = new Post({
        title,
        content,
        userId
    });

    await post.save();

    return post;

};


// 2. Delete Post Service
export const deletePostService = async (postId, userId) => {

    const post = await Post.findByPk(postId);

    if (!post) {

        const error = new Error("Post not found");
        error.statusCode = 404;

        throw error;

    }

    if (post.userId != userId) {

        const error = new Error(
            "You are not authorized to delete this post"
        );

        error.statusCode = 403;

        throw error;

    }

    await post.destroy();

    return true;

};


// 3. Get Posts Details Service
export const getPostsDetailsService = async () => {

    return await Post.findAll({

        attributes: ["id", "title"],

        include: [

            {
                model: User,
                as: "user",
                attributes: ["id", "name"]
            },

            {
                model: Comment,
                as: "comments",
                attributes: ["id", "content"]
            }

        ]

    });

};


// 4. Get Posts Comment Count Service
export const getPostsCommentCountService = async () => {

    return await Post.findAll({

        attributes: [

            "id",

            "title",

            [
                sequelize.fn(
                    "COUNT",
                    sequelize.col("comments.id")
                ),

                "commentCount"
            ]

        ],

        include: [

            {
                model: Comment,
                as: "comments",
                attributes: [],
                required: false
            }

        ],

        group: ["Post.id", "Post.title"],

        subQuery: false

    });

};
