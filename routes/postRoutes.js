const express = require("express");
const Post = require("../models/Post");

console.log("Post routes loaded");
const router = express.Router();


// Create a blog post
router.post("/", async (req, res) => {

    try {

        const post = new Post(req.body);

        await post.save();

        res.json({
            message: "Post created successfully",
            post
        });

    } catch (error) {

        res.status(500).json(error);

    }

});



// Get all blog posts
router.get("/", async (req, res) => {

    try {

        const posts = await Post.find();

        res.json(posts);

    } catch (error) {

        res.status(500).json(error);

    }

});



// Update a blog post
router.put("/:id", async (req, res) => {

    try {

        const post = await Post.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json({
            message: "Post updated successfully",
            post
        });

    } catch (error) {

        res.status(500).json(error);

    }

});



// Delete a blog post
router.delete("/:id", async (req, res) => {

    try {

        await Post.findByIdAndDelete(req.params.id);

        res.json({
            message: "Post deleted successfully"
        });

    } catch (error) {

        res.status(500).json(error);

    }

});


module.exports = router;