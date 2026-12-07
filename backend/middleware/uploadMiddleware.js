
const multer = require('multer');
const path = require('path');
const crypto = require('crypto');
const fs = require('fs/promises');

const {
    validateZipFile
} = require('../services/zipValidationService');

const uploadDirectory = path.join(
    __dirname,
    '../uploads/projects'
);

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDirectory);
    },

    filename: (req, file, cb) => {
        const extension = path.extname(file.originalname).toLowerCase();

        const uniqueFilename =
            `${file.fieldname}-${crypto.randomUUID()}${extension}`;

        cb(null, uniqueFilename);
    }
});

const fileFilter = (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();

    const allowedMimeTypes = [
        'application/zip',
        'application/x-zip-compressed',
        'application/octet-stream'
    ];

    if (
        extension !== '.zip' ||
        !allowedMimeTypes.includes(file.mimetype)
    ) {
        return cb(new Error('Only ZIP files are allowed.'));
    }

    cb(null, true);
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 50 * 1024 * 1024,
        files: 2
    }
}).fields([
    {
        name: 'frontendZip',
        maxCount: 1
    },
    {
        name: 'backendZip',
        maxCount: 1
    }
]);

const projectUpload = (req, res, next) => {
    upload(req, res, async (uploadError) => {
        if (uploadError) {
            return res.status(400).json({
                success: false,
                message: uploadError.message
            });
        }

        const uploadedFiles = Object.values(req.files || {})
            .flat();

        try {
            for (const file of uploadedFiles) {
                await validateZipFile(file.path);
            }

            next();

        } catch (validationError) {
            // Remove uploaded files if validation fails.
            await Promise.all(
                uploadedFiles.map(file =>
                    fs.unlink(file.path).catch(() => {})
                )
            );

            return res.status(400).json({
                success: false,
                message: validationError.message
            });
        }
    });
};

module.exports = projectUpload;
