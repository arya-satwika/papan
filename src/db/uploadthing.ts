import { createUploadthing, UploadThingError } from 'uploadthing/server'
import type { FileRouter } from 'uploadthing/server'
import { db } from './index.ts'
import { images } from './schema.ts'

const f = createUploadthing()

export const uploadRouter = {
    imageUploader: f({
        image: {
            maxFileCount: 1
        }
    })
    .middleware(async () => {
        // This code runs on your server before upload
        const user = { id: 1, name: "Arya" } // Get the user from your auth system here
        // If you throw, the user will not be able to upload
        if (!user) throw new UploadThingError("Unauthorized");

        // Whatever is returned here is accessible in onUploadComplete as `metadata`
        return { userId: user.id };

    }) 
    .onUploadComplete(async ({ metadata, file })=> {
        await db.insert(images).values({
            url: file.ufsUrl,
            fileName: file.name,
            authorId: 1, // Replace with actual user ID in a real application
        })
        console.log(metadata, file)
        return { fileUrl: file.ufsUrl, metadata: metadata }
    })
} satisfies FileRouter

export type UploadRouter = typeof uploadRouter;