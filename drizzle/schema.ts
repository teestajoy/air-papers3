import { pgTable, text } from "drizzle-orm/pg-core";

export const neuralNuggets = pgTable("neural_nuggets", {
  pdflink: text().primaryKey().notNull(),
  summaryPath: text("summary_path"),
  title: text("title"), // ✅ Add this line
});
