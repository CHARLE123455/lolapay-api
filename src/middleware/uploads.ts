
import type { Request } from 'express';
import multer, { type FileFilterCallback } from 'multer';
import { AVATAR_MAX_BYTES, AVATAR_MIME_TYPES } from '../config/uploads';
import { badRequest } from '../lib/errors';

interface AvatarRequest extends Request {
    file?: Express.Multer.File;
}

function avatarFileFilter(
    _req: AvatarRequest,
    file: Express.Multer.File,
    cb: FileFilterCallback
): void {
    if ((AVATAR_MIME_TYPES as readonly string[]).includes(file.mimetype)) {
        return cb(null, true);
    }

    return cb(
        badRequest(
            `Only ${AVATAR_MIME_TYPES.map(m => m.split('/')[1]).join(', ')} images are allowed`
        )
    );
}

const avatarStorage = multer.memoryStorage();

export const uploadAvatar = multer({
    storage: avatarStorage,
    limits: {
        fileSize: AVATAR_MAX_BYTES,
        files: 1
    },
    fileFilter: avatarFileFilter
}).single('avatar');
