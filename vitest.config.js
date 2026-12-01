import { defineConfig } from "vitest/config";

// Testy roota (tokeny, generator) są osobno od testów pakietu web/.
export default defineConfig({ test: { include: ["test/**/*.test.js"] } });
