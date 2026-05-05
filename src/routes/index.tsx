import { createFileRoute } from '@tanstack/react-router'
import { UploadButton } from '../utils/uploadthing'
import { Sidebar } from '@/components/sidebar';
import { createWorker } from 'tesseract.js';
import { getImages } from '#/utils/forms';

export const Route = createFileRoute('/')({ component: Home })

async function readImage(image: string ){
  const worker = await createWorker('eng');
  const ret = await worker.recognize(image);
  await worker.terminate();
  return ret.data.text;
}

async function Home() {
  const  images = await getImages();
  // const imgText: string[] = []
  // for (const image of images) {
  //   readImage(image.url).then((text) => {
  //     imgText.push(text);
  //   }).catch((error) => {
  //     console.error(`Error reading image ${image.id}:`, error);
  //   });
  // }

  return (
    <div className="p-8">
      <Sidebar/>
      {images.map(async (image) => (
        <div key={image.id}>
          <img src={image.url} alt={image.fileName} />
          <p>{await readImage(image.url)}</p>
        </div>
      ))}
      <UploadButton 
        endpoint="imageUploader"
      />

    </div>
  )
}
