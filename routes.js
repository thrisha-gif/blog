const express = require('express');
const total = await Blog.countDocuments(filter);
const blogs = await Blog.find(filter)
.sort({ createdAt: -1 })
.skip((page - 1) * limit)
.limit(parseInt(limit))
.populate('author', 'name email');


res.json({ total, page: parseInt(page), limit: parseInt(limit), blogs });
} catch (err) {
console.error(err);
res.status(500).send('Server error');
}
});


// Read single
router.get('/:id', async (req, res) => {
try {
const blog = await Blog.findById(req.params.id).populate('author', 'name email');
if (!blog) return res.status(404).json({ msg: 'Blog not found' });
res.json(blog);
} catch (err) {
console.error(err);
res.status(500).send('Server error');
}
});


// Update (only author)
router.put('/:id', auth, async (req, res) => {
try {
const blog = await Blog.findById(req.params.id);
if (!blog) return res.status(404).json({ msg: 'Blog not found' });
if (blog.author.toString() !== req.user._id.toString())
return res.status(403).json({ msg: 'Forbidden' });


const { title, content, category, image } = req.body;
blog.title = title ?? blog.title;
blog.content = content ?? blog.content;
blog.category = category ?? blog.category;
blog.image = image ?? blog.image;
blog.updatedAt = Date.now();
await blog.save();
res.json(blog);
} catch (err) {
console.error(err);
res.status(500).send('Server error');
}
});


// Delete (only author)
router.delete('/:id', auth, async (req, res) => {
try {
const blog = await Blog.findById(req.params.id);
if (!blog) return res.status(404).json({ msg: 'Blog not found' });
if (blog.author.toString() !== req.user._id.toString())
return res.status(403).json({ msg: 'Forbidden' });


await blog.remove();
res.json({ msg: 'Blog removed' });
} catch (err) {
console.error(err);
res.status(500).send('Server error');
}
});


module.exports = router;