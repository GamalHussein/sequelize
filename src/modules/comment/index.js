
export { Comment } from "./comment.model.js";

export {
    createBulkCommentsService,
    updateCommentService,
    findOrCreateCommentService,
    searchCommentsService,
    getNewestCommentsService,
    getCommentDetailsService
} from "./comment.service.js";

export {
    createBulkComments,
    updateComment,
    findOrCreateComment,
    searchComments,
    getNewestComments,
    getCommentDetails
} from "./comment.controller.js";
