INSERT INTO movies (id, title, description, duration_minutes, rating, release_date) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', 'Inception', 'A thief who steals corporate secrets', 148, 'PG-13', '2010-07-16'),
  ('550e8400-e29b-41d4-a716-446655440002', 'The Matrix', 'A hacker discovers the truth', 136, 'R', '1999-03-31'),
  ('550e8400-e29b-41d4-a716-446655440003', 'Interstellar', 'A team of explorers travel through a wormhole in space', 169, 'PG-13', '2014-11-05');

INSERT INTO rooms (id, name, capacity) VALUES
  ('550e8400-e29b-41d4-a716-446655440010', 'Salle 1', 100),
  ('550e8400-e29b-41d4-a716-446655440011', 'Salle 2', 80),
  ('550e8400-e29b-41d4-a716-446655440012', 'Salle 3', 50);

INSERT INTO screenings (id, movie_id, room_id, start_time, price) VALUES
  ('550e8400-e29b-41d4-a716-446655440020', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440010', NOW(), '12.50'),
  ('550e8400-e29b-41d4-a716-446655440021', '550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440011', NOW() + INTERVAL '2 hours', '10.00'),
  ('550e8400-e29b-41d4-a716-446655440022', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440012', NOW() + INTERVAL '4 hours', '9.50'),
  ('550e8400-e29b-41d4-a716-446655440023', '550e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440010', NOW() + INTERVAL '6 hours', '14.00');
