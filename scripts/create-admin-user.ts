import bcrypt from "bcrypt";
import { db } from "../server/db";
import { users } from "../shared/schema";
import { sql } from "drizzle-orm";

async function createAdminUser() {
  const username = "admin";
  const password = "admin123";
  
  console.log("Creating admin user...");
  console.log("Username:", username);
  console.log("Password:", password);
  
  const hashedPassword = await bcrypt.hash(password, 10);
  
  try {
    const result = await db.insert(users).values({
      id: sql`gen_random_uuid()`,
      username,
      email: "admin@example.com",
      password: hashedPassword,
      firstName: "Admin",
      lastName: "User",
    }).returning();
    
    console.log("\n✅ Admin user created successfully!");
    console.log("User ID:", result[0].id);
    console.log("\nYou can now log in with:");
    console.log("  Username: admin");
    console.log("  Password: admin123");
    console.log("\nIMPORTANT: Change this password after your first login!");
    
    process.exit(0);
  } catch (error: any) {
    if (error.message?.includes("duplicate key")) {
      console.log("\n⚠️  Admin user already exists!");
      console.log("Username: admin");
      console.log("Password: admin123");
    } else {
      console.error("\n❌ Error creating admin user:", error.message);
      process.exit(1);
    }
  }
}

createAdminUser();
