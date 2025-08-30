import { Hono } from "hono";
import { getDb } from "./db/db";
import { todoTable, usersTable } from "./db/schema";
import {
  inputUser,
  inputUserType,
  inputTodo,
  inputTodoType,
  updateTodo,
  updateTodoType
} from "./utils/zod";
import { eq } from "drizzle-orm";

type Variables = {
  db: ReturnType<typeof getDb>;
};

const app = new Hono<{
  Bindings: { DATABASE_URL: string };
  Variables: Variables;
}>();

app.use("*", async (c, next) => {
  // Attach db to context for each request
  c.set("db", getDb(c.env.DATABASE_URL));
  await next();
});

app.get("/", (c) => {
  return c.text("This is a Cloud Flare App that uses Hono and Drizzle ORM");
});

app.post("/users", async (c) => {
  const userData = await c.req.json();
  const parsed = inputUser.safeParse(userData);
  if (!parsed.success) {
    return c.json({ message: "Invalid data" }, 400);
  }
  const id = crypto.randomUUID();
  const user: inputUserType = parsed.data;

  const db = c.get("db");
  const result = await db
    .insert(usersTable)
    .values({ id: id, ...user })
    .returning();

  return c.json({ message: "User Regestered", data: result });
});

app.get("/users", async (c) => {
  const db = c.get("db");
  const usersData = await db.select().from(usersTable);
  return c.json(usersData);
});

app.post("/todos", async (c) => {
  try {
    const todoData = await c.req.json();
    const parsed = inputTodo.safeParse(todoData);
    if (!parsed.success) {
      return c.json({ message: "Invalid data" }, 400);
    }
    const id: string = crypto.randomUUID();
    const todo: inputTodoType = parsed.data;

    const db = c.get("db");
    const result = await db
      .insert(todoTable)
      .values({ id: id, iscompleted: false, ...todo })
      .returning();
    return c.json({ message: "Todo Added", data: result });
  } catch (err) {
    console.log(err);
    c.status(401);
    return c.json({ message: "Todo Not Inserted" });
  }
});

app.get("/todos", async (c) => {
  try {
    const db = c.get("db");
    const todosData = await db.select().from(todoTable);
    return c.json(todosData);
  } catch (e) {
    console.log(e);
    c.status(401);
    return c.json({ message: "Unable to fetch" });
  }
});

app.put("/todos/:id", async (c) => {
  try {
    const params = c.req.param();
    const todoData = await c.req.json();

    const todoId: string = params.id;

    const parsed = updateTodo.safeParse(todoData);
    if (!parsed.success) {
      return c.json({ message: "Invalid data" }, 400);
    }

    const todo: updateTodoType = parsed.data;

    const db = c.get("db");

    const result = await db
      .update(todoTable)
      .set(todo)
      .where(eq(todoTable.id, todoId))
      .returning();
    return c.json({ message: "Todo updated", data: result });
  } catch (e) {
    console.log(e);
    c.status(401);
    return c.json({ message: "Unable to fetch" });
  }
});

app.delete("/todos/:id", async (c) => {
  try {
    const params = c.req.param();

    const todoId: string = params.id;

    const db = c.get("db");

    const result = await db.delete(todoTable).where(eq(todoTable.id,todoId));
    return c.json({ message: "Todo deleted", data: result });
  } catch (e) {
    console.log(e);
    c.status(401);
    return c.json({ message: "Unable to delete" });
  }
});

export default app;
