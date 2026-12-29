# Schema and migration

1. Edit `prisma/schema.prisma`: snake_case fields, explicit `@db.*` types, `@@map` to the table name, `created_at`/`updated_at` like the other models, and both sides of each relation. Choose `onDelete` deliberately.
2. The migration commands below change the user's database. Show the schema change and ask before running them. Never accept a database reset. If Prisma reports that existing tables are not in the migration history, stop and point to `npm run db:baseline`.
3. Create the migration without applying it: `npm run db:migrate -- --name <name> --create-only`
4. For a new table, append its trigger to the generated `migration.sql`:
   ```sql
   CREATE TRIGGER set_<table>_updated_at BEFORE UPDATE ON public.<table> FOR EACH ROW EXECUTE FUNCTION update_modified_timestamp();
   ```
5. Apply with `npm run db:migrate`, then run `npm run db:generate`.
6. DATE or money column: add it to the `$extends` block in `src/config/prisma.js`.
7. Unique constraint: add its index name (`<table>_<columns>_key`) and message to `DUPLICATE_MESSAGES` in `src/middlewares/error.middleware.js`.
