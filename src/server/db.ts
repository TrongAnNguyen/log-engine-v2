import { env } from "@/env";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "../../generated/prisma/client";
import { isDev } from "@/constants";

const adapter = isDev
  ? new PrismaPg({ connectionString: env.DATABASE_URL })
  : new PrismaNeon({ connectionString: env.DATABASE_URL });

const createPrismaClient = () =>
  new PrismaClient({
    adapter,
    log: isDev ? ["query", "error", "warn"] : ["error"],
  });

const globalForPrisma = globalThis as unknown as {
  prisma: ReturnType<typeof createPrismaClient> | undefined;
};

export const db = globalForPrisma.prisma ?? createPrismaClient();

if (env.NODE_ENV !== "production") globalForPrisma.prisma = db;
