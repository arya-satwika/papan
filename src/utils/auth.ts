import { createServerFn } from "@tanstack/react-start";

export const getUser = createServerFn({ method: 'GET' })
  .inputValidator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    return (data.id)
  })