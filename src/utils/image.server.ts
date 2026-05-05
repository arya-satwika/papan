import { db } from "@/db/index.ts";
import { images } from "@/db/schema.ts";

export async function getImageFromDB (){
    const resImage= await db.select().from(images)
    return resImage
}