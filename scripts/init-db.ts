import { getDb, initSchema } from "../lib/db";

const db = getDb();
initSchema(db);

console.log("Database initialized successfully.");
