import { eq, gte, and, asc } from "drizzle-orm";
import { db } from "../db";
import { screenings } from "./schema";

export async function listUpcomingScreenings(movieId: string, from: Date) {
  return db
    .select()
    .from(screenings)
    .where(and(eq(screenings.movieId, movieId), gte(screenings.startTime, from)))
    .orderBy(asc(screenings.startTime));
}
