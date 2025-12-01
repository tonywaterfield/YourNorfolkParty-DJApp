import Airtable from "airtable";
import { v4 as uuidv4 } from "uuid";

const apiKey = process.env.AIRTABLE_API_KEY;
const baseId = process.env.AIRTABLE_BASE_ID;

if (!apiKey || !baseId) {
  console.error("Missing credentials");
  process.exit(1);
}

const airtableClient = new Airtable({ apiKey });
const base = airtableClient.base(baseId);

async function seed() {
  try {
    console.log("\nSeeding Airtable with demo data...\n");
    
    // Create admin user
    const adminId = uuidv4();
    const adminRecord = await base.table("Users").create({
      Email: "admin@example.com",
      FirstName: "Demo",
      LastName: "Admin",
      Role: "admin",
    });
    console.log("✓ Admin user created");
    
    // Create client user
    const clientId = uuidv4();
    await base.table("Users").create({
      Email: "client@example.com",
      FirstName: "John",
      LastName: "Smith",
      Role: "client",
    });
    console.log("✓ Client user created");
    
    // Create package
    const pkgRecord = await base.table("Packages").create({
      Name: "Wedding Premium",
      Description: "Complete wedding DJ package with MC services",
      EventType: "wedding",
      BasePrice: "1500",
    });
    console.log("✓ Package created");
    
    // Create lead
    const leadRecord = await base.table("Leads").create({
      Name: "Sarah Johnson",
      Email: "sarah@example.com",
      Phone: "(555) 123-4567",
      EventType: "wedding",
      Status: "new",
      Notes: "First time customer, very interested in premium package",
    });
    console.log("✓ Lead created");
    
    // Create event
    const eventDate = new Date();
    eventDate.setDate(eventDate.getDate() + 60);
    
    const eventRecord = await base.table("Events").create({
      Name: "Johnson-Smith Wedding Reception",
      EventType: "wedding",
      Venue: "The Grand Ballroom, Downtown",
      Status: "planning",
      EventDate: eventDate.toISOString().split('T')[0],
      GroupPin: "1234",
    });
    console.log("✓ Event created");
    
    // Create music requests
    await base.table("MusicRequests").create({
      Title: "Levitating",
      Artist: "Dua Lipa",
      Category: "must_play",
      Status: "approved",
    });
    console.log("✓ Music request created");
    
    // Create package
    await base.table("Packages").create({
      Name: "Birthday Bash",
      Description: "High-energy birthday party DJ package",
      EventType: "birthday",
      BasePrice: "800",
    });
    console.log("✓ Birthday package created");
    
    console.log("\n✅ Demo data successfully created!\n");
    console.log("Login credentials:");
    console.log("  Admin: admin@example.com");
    console.log("  Client: client@example.com");
    console.log("  Guest PIN: 1234\n");
    
    process.exit(0);
  } catch (error: any) {
    console.error("\n✗ Error:", error.message);
    console.error("Status:", error.statusCode);
    console.error("Full error:", error);
    process.exit(1);
  }
}

seed();
