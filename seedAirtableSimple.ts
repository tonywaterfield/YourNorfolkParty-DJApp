import Airtable from "airtable";
import { v4 as uuidv4 } from "uuid";

const apiKey = process.env.AIRTABLE_API_KEY;
const baseId = process.env.AIRTABLE_BASE_ID;

console.log("API Key exists:", !!apiKey);
console.log("Base ID:", baseId);

if (!apiKey || !baseId) {
  console.error("Missing credentials");
  process.exit(1);
}

const airtableClient = new Airtable({ apiKey });
const base = airtableClient.base(baseId);

async function seed() {
  try {
    console.log("\nAttempting to create records...\n");
    
    // Try to create an admin user record
    const adminRecord = await base.table("Users").create({
      id: uuidv4(),
      email: "admin@example.com",
      firstName: "Demo",
      lastName: "Admin",
      role: "admin",
    });
    console.log("✓ Admin user created successfully!");
    
    // Try to create a package
    const pkgRecord = await base.table("Packages").create({
      id: uuidv4(),
      name: "Wedding Premium",
      description: "Complete wedding DJ package",
      eventType: "wedding",
      basePrice: "1500",
      features: "4-hour service, MC services, Lighting, Sound system",
      active: true,
      createdAt: new Date().toISOString(),
    });
    console.log("✓ Package created successfully!");
    
    // Create an event
    const eventRecord = await base.table("Events").create({
      id: uuidv4(),
      clientId: adminRecord.id,
      name: "Demo Wedding Reception",
      eventDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
      eventType: "wedding",
      venue: "The Grand Ballroom",
      packageId: pkgRecord.id,
      totalAmount: "1800",
      paidAmount: "900",
      status: "confirmed",
      groupId: uuidv4(),
      groupPin: "1234",
    });
    console.log("✓ Event created successfully!");
    
    console.log("\n✅ Demo data successfully created in Airtable!");
    console.log("\nLogin details:");
    console.log("  Admin Email: admin@example.com");
    console.log("  Guest PIN: 1234");
    
    process.exit(0);
  } catch (error: any) {
    console.error("\n✗ Error:", error.message);
    console.error("Status:", error.statusCode);
    console.error("Error code:", error.error);
    process.exit(1);
  }
}

seed();
