import { createServerFn } from '@tanstack/react-start'
import { getImageFromDB } from './image.server'

// GET request (default)
export const getData = createServerFn().handler(async () => {
    console.log('GET request received on the server!')
    return { message: 'Hello from server!' }
})

// POST request
export const saveData = createServerFn({ method: 'POST' }).handler(async () => {
  // Server-only logic
  return { success: true }
})

// users.functions.ts - Server functions

export const getUser = createServerFn({ method: 'GET' })
  .inputValidator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    return ({ id: data.id, name: 'John Doe' })
})

export const getImages = createServerFn({method: 'GET'}).handler(async() => {
  const resImages = await getImageFromDB()
  return resImages
})