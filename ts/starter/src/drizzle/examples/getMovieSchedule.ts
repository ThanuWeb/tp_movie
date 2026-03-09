import { eq, asc } from "drizzle-orm";
import { db } from "../db";
import { movies, screenings, rooms } from "./schema";

export async function getMovieSchedule(movieId: string) {
  return db
    .select({
      movieId: movies.id,
      movieTitle: movies.title,
      screeningId: screenings.id,
      startTime: screenings.startTime,
      roomName: rooms.name,
    })
    .from(movies)
    .innerJoin(screenings, eq(screenings.movieId, movies.id))
    .innerJoin(rooms, eq(rooms.id, screenings.roomId))
    .where(eq(movies.id, movieId))
    .orderBy(asc(screenings.startTime));
}
