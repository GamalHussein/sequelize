
import {
    createPostService,
    deletePostService,
    getPostsDetailsService,
    getPostsCommentCountService
} from "./post.service.js";


// 1. Create Post Controller
export const createPost = async (req, res, next) => {

    try {

        await createPostService(req.body);

        res.status(201).json({
            message: "Post created successfully"
        });

    } catch (error) {

        next(error);

    }

};


// 2. Delete Post Controller
export const deletePost = async (req, res, next) => {

    try {

        await deletePostService(
            req.params.postId,
            req.body.userId
        );

        res.json({
            message: "Post deleted"
        });

    } catch (error) {

        next(error);

    }

};


// 3. Get Posts Details Controller
export const getPostsDetails = async (req, res, next) => {

    try {

        const posts = await getPostsDetailsService();

        res.json(posts);

    } catch (error) {

        next(error);

    }

};


// 4. Get Posts Comment Count Controller
export const getPostsCommentCount = async (req, res, next) => {

    try {

        const posts = await getPostsCommentCountService();

        res.json(posts);

    } catch (error) {

        next(error);

    }

};
