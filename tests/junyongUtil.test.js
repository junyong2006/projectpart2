const fs = require('fs').promises;
const path = require('path');
const { viewPosts } = require('../utils/junyongUtil.js');

jest.mock('fs', () => ({
    promises: {
        readFile: jest.fn(),
        writeFile: jest.fn()
    }
}));

describe('Backend Unit Tests - viewPosts()', () => {
    let req, res;

    beforeEach(() => {
        req = {};
        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    test('returns posts when resources.json exists', async () => {
        const mockData = [
            { id: 1, title: 'Test Post', author: 'Admin' }
        ];

        fs.readFile.mockResolvedValueOnce(JSON.stringify(mockData));

        await viewPosts(req, res);

        expect(fs.readFile).toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(mockData);
    });

    test('creates resources.json from template if file does not exist', async () => {
        const templateData = [
            { id: 1, title: 'Template Post' }
        ];

        fs.readFile
            .mockRejectedValueOnce({ code: 'ENOENT' })
            .mockResolvedValueOnce(JSON.stringify(templateData));

        await viewPosts(req, res);

        expect(fs.writeFile).toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(templateData);
    });

    test('returns 500 on unexpected error', async () => {
        fs.readFile.mockRejectedValueOnce(new Error('Read failure'));

        await viewPosts(req, res);

        expect(res.status).toHaveBeenCalledWith(500);
        expect(res.json).toHaveBeenCalledWith(
            expect.objectContaining({ message: 'Read failure' })
        );
    });
});
