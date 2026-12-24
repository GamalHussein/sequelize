
import { Router } from "express";

import {
    signup,
    createOrUpdateUser,
    getUserByEmail,
    getUserById
} from "../modules/user/index.js";

import {
    createPost,
    deletePost,
    getPostsDetails,
    getPostsCommentCount
} from "../modules/post/index.js";

import {
    createBulkComments,
    updateComment,
    findOrCreateComment,
    searchComments,
    getNewestComments,
    getCommentDetails
} from "../modules/comment/index.js";

const router = Router();


// ==================== USER ROUTES ====================

router.post("/users/signup", signup);

router.put("/users/:id", createOrUpdateUser);

router.get("/users/by-email", getUserByEmail);

// Assignment specifies /user/:id
router.get("/user/:id", getUserById);


// ==================== POST ROUTES ====================

router.post("/posts", createPost);

router.delete("/posts/:postId", deletePost);

router.get("/posts/details", getPostsDetails);

router.get("/posts/comment-count", getPostsCommentCount);


// ==================== COMMENT ROUTES ====================

router.post("/comments", createBulkComments);

router.patch("/comments/:commentId", updateComment);

router.post("/comments/find-or-create", findOrCreateComment);

router.get("/comments/search", searchComments);

router.get("/comments/newest/:postId", getNewestComments);

router.get("/comments/details/:id", getCommentDetails);


export default router;
