const express = require("express");
const Comment = require("../models/Comment");

const router = express.Router();


// Add comment
router.post("/", async (req, res) => {

    try {

        const comment = new Comment(req.body);

        await comment.save();

        res.json({
            message: "Comment added successfully",
            comment
        });

    } catch(error) {

        res.status(500).json(error);

    }

});



// Get comments
router.get("/:postId", async (req, res) => {

    try {

        const comments = await Comment.find({
            postId: req.params.postId
        });

        res.json(comments);

    } catch(error) {

        res.status(500).json(error);

    }

});


module.exports = router;