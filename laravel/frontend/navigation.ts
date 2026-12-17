export function usePathname() { return typeof window === "undefined" ? "/" : window.location.pathname; }
export function useRouter() { return {push: (path: string) => window.location.assign(path)}; }
