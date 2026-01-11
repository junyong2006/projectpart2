const fs = require('fs').promises;
const path = require('path');
 
const RESOURCES_FILE = path.join('utils', 'resources.json');
const TEMPLATE_FILE = path.join('utils', 'resources.template.json');
 
async function deleteBlogPost(req, res) {
    try {
        const { id } = req.params;
 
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
 
        const index = resources.findIndex(item => item.id.toString() === id);
 
        if (index === -1) {
            return res.status(404).json({ message: "Blog post not found" });
        }
 
        resources.splice(index, 1);
 
        await fs.writeFile(RESOURCES_FILE, JSON.stringify(resources, null, 2), 'utf8');
 
        return res.status(200).json({ message: "Blog post deleted", resources });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: error.message });
    }
}
 
module.exports = { deleteBlogPost };