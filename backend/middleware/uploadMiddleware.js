
const multer = require('multer');
const path = require('path');
const crypto = require('crypto');

// Location where uploaded project ZIP files will be stored
const uploadDirectory = path.join(
    __dirname,
    '../uploads/projects'
);

// Configure how uploaded files are stored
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

// Accept ZIP files only
const fileFilter = (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();

    const allowedMimeTypes = [
        'application/zip',
        'application/x-zip-compressed',
        'application/octet-stream'
    ];

    if (extension !== '.zip' || !allowedMimeTypes.includes(file.mimetype)) {
        return cb(
            new Error('Only ZIP files are allowed.')
        );
    }

    cb(null, true);
};

// Configure Multer
const projectUpload = multer({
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

module.exports = projectUpload;
