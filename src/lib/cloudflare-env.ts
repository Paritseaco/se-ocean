import {getRuntimeEnv as runtime} from "./booking-service";
import type {D1Database} from "@cloudflare/workers-types";
export type D1DB=D1Database;
export const getRuntimeEnv=(locals?:unknown):Record<string,unknown>=>runtime(locals)??{};
