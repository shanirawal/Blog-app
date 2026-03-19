const postModel = require("../model/post.model");
const { uploadFile } = require("../services/storage.service");

async function createPost(req, res) {
  const { title, content } = req.body;
  const file = req.file;

  const result = await uploadFile(file.buffer.toString("base64"));

  const post = await postModel.create({
    image: result.url,
    title,
    content,
  });

  res.status(201).json({
    message: "Post created successfully",
    post: {
      id: post._id,
      image: post.image,
      title: post.title,
      content: post.content,
    },
  });
}

async function deletePost(req, res) {
  try {
    const { id } = req.params;

    const post = await postModel.findById(id);

    if (!post) {
      return res.status(404).json({ message: "Post Not Found" });
    }

    await post.deleteOne();

    res.status(200).json({
      success: true,
      message: "Post deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting post",
      error: error.message,
    });
  }
}

async function updatePost(req, res) {
  try {
    const { id } = req.params;

    const post = await postModel.findById(id);

    if (!post) {
      return res.status(404).json({ message: "Post Not Found" });
    }

    const { title, content } = req.body;
    const file = req.file;

    if (!title && !content && !file) {
      return res.status(400).json({ message: "Nothing to change" });
    }

    if (file) {
      const result = await uploadFile(file.buffer.toString("base64"));
      post.image = result.url;
    }

    post.title = title || post.title;
    post.content = content || post.content;

    await post.save();

    res.status(200).json({ 
        message: "Updated!!" ,
        post :{
            image : post.image,
            title : post.title,
            content : post.content
        }
        });
  } catch (error) {
    res.status(500).json({
      message: "Error updating post",
      error: error.message,
    });
  }
}

async function getAllPost(req,res) {
   try {
    const posts = await postModel.find()
      .populate("image title content")
      .limit(10)
      .sort({ createdAt: -1 }); // latest first

    res.status(200).json({
      success: true,
      count: posts.length,
      posts,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching posts",
      error: error.message,
    });
  }
}

async function getPostById(req,res) {
    try {
    const { id } = req.params;

    const post = await postModel.findById(id).populate(
      
      "image title content"
    );

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    res.status(200).json({
      success: true,
      post,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching post",
      error: error.message,
    });
  }
}

module.exports = { createPost, deletePost , updatePost ,getAllPost , getPostById };
