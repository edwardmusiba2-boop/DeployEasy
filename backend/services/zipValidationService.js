
const yauzl = require('yauzl');
const path = require('path');

const MAX_ENTRIES = 5000;
const MAX_UNCOMPRESSED_SIZE = 200 * 1024 * 1024;
const MAX_SINGLE_FILE_SIZE = 100 * 1024 * 1024;

const validateZipFile = (filePath) => {
    return new Promise((resolve, reject) => {
        yauzl.open(
            filePath,
            {
                lazyEntries: true,
                autoClose: true
            },
            (error, zipFile) => {
                if (error || !zipFile) {
                    return reject(
                        new Error('The uploaded file is not a valid ZIP archive.')
                    );
                }

                let entryCount = 0;
                let totalUncompressedSize = 0;
                let settled = false;

                const fail = (message) => {
                    if (settled) return;

                    settled = true;
                    reject(new Error(message));

                    try {
                        zipFile.close();
                    } catch (error) {
                        // The archive may already be closed.
                    }
                };

                zipFile.on('entry', (entry) => {
                    if (settled) return;

                    entryCount++;

                    const entryPath = entry.fileName.replace(/\\/g, '/');
                    const normalizedPath = path.posix.normalize(entryPath);

                    if (
                        entryPath.startsWith('/') ||
                        /^[a-zA-Z]:/.test(entryPath) ||
                        normalizedPath === '..' ||
                        normalizedPath.startsWith('../') ||
                        entryPath.includes('\0')
                    ) {
                        return fail(
                            'The ZIP archive contains an unsafe file path.'
                        );
                    }

                    if (entryCount > MAX_ENTRIES) {
                        return fail(
                            'The ZIP archive contains too many files.'
                        );
                    }

                    const isDirectory = entry.fileName.endsWith('/');

                    if (!isDirectory) {
                        if (entry.uncompressedSize > MAX_SINGLE_FILE_SIZE) {
                            return fail(
                                'A file inside the ZIP archive exceeds the allowed size.'
                            );
                        }

                        totalUncompressedSize += entry.uncompressedSize;

                        if (totalUncompressedSize > MAX_UNCOMPRESSED_SIZE) {
                            return fail(
                                'The extracted contents of the ZIP archive exceed 200 MB.'
                            );
                        }
                    }

                    zipFile.readEntry();
                });

                zipFile.on('end', () => {
                    if (settled) return;

                    if (entryCount === 0) {
                        return fail('The ZIP archive is empty.');
                    }

                    settled = true;

                    resolve({
                        valid: true,
                        entryCount,
                        uncompressedSize: totalUncompressedSize
                    });
                });

                zipFile.on('error', () => {
                    fail('Unable to read the ZIP archive.');
                });

                zipFile.readEntry();
            }
        );
    });
};

module.exports = {
    validateZipFile
};
