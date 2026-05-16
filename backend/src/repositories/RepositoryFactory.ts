import { env } from "../config/env.js";
import { InMemoryOperationalRepository } from "./InMemoryOperationalRepository.js";
import type { OperationalRepository } from "./OperationalRepository.js";

export function createOperationalRepository(): OperationalRepository {
  switch (env.DATABASE_ADAPTER) {
    case "mongodb":
      return new InMemoryOperationalRepository(env.SITE_ID);
    case "inmemory":
    default:
      return new InMemoryOperationalRepository(env.SITE_ID);
  }
}

