import { eq } from "drizzle-orm";
import { db } from "../db";
import { movies, rooms, screenings } from "./schema";

export async function createScreening(input: {
  movieId: string;
  roomId: string;
  startTime: Date;
  price: string;
}) {
  const [movie] = await db.select({ id: movies.id }).from(movies).where(eq(movies.id, input.movieId));
  const [room] = await db.select({ id: rooms.id }).from(rooms).where(eq(rooms.id, input.roomId));
  if (!movie || !room) return null;

  const [created] = await db.insert(screenings).values(input).returning();
  return created;
}
