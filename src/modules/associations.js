import { User } from "./user/index.js";
import { Post } from "./post/index.js";
import { Comment } from "./comment/index.js";

console.log("User Model:", !!User);
console.log("Post Model:", !!Post);
console.log("Comment Model:", !!Comment);

// User Associations
User.hasMany(Post, { foreignKey: "userId", as: "posts" });
Post.belongsTo(User, { foreignKey: "userId", as: "user" });

// Post Associations
Post.hasMany(Comment, { foreignKey: "postId", as: "comments" });
Comment.belongsTo(Post, { foreignKey: "postId", as: "post" });

// Comment Associations
User.hasMany(Comment, { foreignKey: "userId", as: "comments" });
Comment.belongsTo(User, { foreignKey: "userId", as: "user" });

console.log("Associations Loaded Successfully");