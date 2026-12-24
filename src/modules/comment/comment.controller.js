
import {
    createBulkCommentsService,
    updateCommentService,
    findOrCreateCommentService,
    searchCommentsService,
    getNewestCommentsService,
    getCommentDetailsService
} from "./comment.service.js";


// 1. Bulk Create Comments
export const createBulkComments = async (req, res, next) => {

    try {

        await createBulkCommentsService(req.body.comments);

        res.status(201).json({
            message: "Comments created"
        });

    } catch (error) {

        next(error);

    }

};


// 2. Update Comment
export const updateComment = async (req, res, next) => {

    try {

        await updateCommentService(
            req.params.commentId,
            req.body
        );

        res.json({
            message: "Comment updated"
        });

    } catch (error) {

        next(error);

    }

};


// 3. Find Or Create
export const findOrCreateComment = async (req, res, next) => {

    try {

        const [comment, created] =
            await findOrCreateCommentService(req.body);

        res.json({
            comment,
            created
        });

    } catch (error) {

        next(error);

    }

};


// 4. Search Comments
export const searchComments = async (req, res, next) => {

    try {

        const { word } = req.query;

        if (!word) {

            return res.status(400).json({
                message: "Please provide a search word"
            });

        }

        const result = await searchCommentsService(word);

        if (result.count === 0) {

            return res.json({
                message: "No comments found"
            });

        }

        res.json(result);

    } catch (error) {

        next(error);

    }

};


// 5. Get Newest Comments
export const getNewestComments = async (req, res, next) => {

    try {

        const comments = await getNewestCommentsService(
            req.params.postId
        );

        res.json(comments);

    } catch (error) {

        next(error);

    }

};


// 6. Get Comment Details
export const getCommentDetails = async (req, res, next) => {

    try {

        const comment = await getCommentDetailsService(
            req.params.id
        );

        if (!comment) {

            return res.status(404).json({
                message: "No comment found"
            });

        }

        res.json(comment);

    } catch (error) {

        next(error);

    }

};
