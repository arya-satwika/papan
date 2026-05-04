import { createServerFn } from "@tanstack/react-start";

const login = createServerFn().handler(async ({ username }) => {
    // login with username only
})