import { db } from "../prisma/db";
import type { Models } from "../prisma/contract";
export type User = Omit<Models.public_User, "courses">;

export async function findUserWithEmail(email: string): Promise<User | null> {
  return db.orm.public.User.where({ email: email }).first();
}

export async function findUserWithId(id: number): Promise<User | null> {
  return db.orm.public.User.where({ id: id }).first();
}

export async function userExistsWithEmail(email: string): Promise<boolean> {
  return (await findUserWithEmail(email)) !== null;
}

export async function addUser(
  email: string,
  passwordHash: string,
): Promise<User> {
  const user = db.orm.public.User.create({
    email: email,
    passwordHash: passwordHash,
  });
  return user;
}
