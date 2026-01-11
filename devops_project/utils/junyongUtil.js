const fs = require('fs').promises;
const path = require('path');

const RESOURCES_FILE = path.join('utils', 'resources.json');
const TEMPLATE_FILE = path.join('utils', 'resources.template.json');

async function viewPosts(req, res) {
    try {
        let resources = [];

        try {
            const data = await fs.readFile(RESOURCES_FILE, 'utf8');
            resources = JSON.parse(data);

        } catch (err) {
            if (err.code === 'ENOENT') {
                const templateData = await fs.readFile(TEMPLATE_FILE, 'utf8');
                resources = JSON.parse(templateData);
                await fs.writeFile(RESOURCES_FILE, JSON.stringify(resources, null, 2), 'utf8');
            } else {
                throw err;
            }
        }

        return res.status(200).json(resources);

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: error.message });
    }
}

function viewSinglePost(req, res) {
    const id = req.params.id;

    const fs = require('fs');
    const data = JSON.parse(fs.readFileSync('./utils/resources.json'));

    const post = data.find(p => p.id == id);

    if (!post) {
        return res.status(404).json({ error: "Post not found" });
    }

    res.json(post);
}

module.exports = { viewPosts, viewSinglePost };
