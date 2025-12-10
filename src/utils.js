// CONFIGURAR __dirname PARA MÓDULOS ES6
import { dirname } from "path";
import { fileURLToPath } from "url";

export const serverRoot = dirname(fileURLToPath(import.meta.url));