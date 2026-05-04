import { createFileRoute } from '@tanstack/react-router'
import { UploadButton } from '../utils/uploadthing'
import { Sidebar } from '@/components/sidebar';

export const Route = createFileRoute('/')({ component: Home })


function Home() {
  return (
    <div className="p-8">
      <Sidebar/>
      <UploadButton 
        endpoint="imageUploader"
      />
    </div>
  )
}
