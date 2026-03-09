import { eq, count } from "drizzle-orm";
import { db } from "../db";
import { movies, screenings } from "./schema";

export async function listMoviesWithCount() {
  return db
    .select({
      id: movies.id,
      title: movies.title,
      screeningsCount: count(screenings.id),
    })
    .from(movies)
    .leftJoin(screenings, eq(screenings.movieId, movies.id))
    .groupBy(movies.id, movies.title);
}
