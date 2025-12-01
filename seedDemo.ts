import Airtable from "airtable";

const apiKey = process.env.AIRTABLE_API_KEY;
const baseId = process.env.AIRTABLE_BASE_ID;

const airtableClient = new Airtable({ apiKey });
const base = airtableClient.base(baseId);

async function seed() {
  try {
    console.log("Creating demo data...\n");
    
    // Users
    const u1 = await base.table("Users").create([{ fields: { Email: "admin@dj.com", FirstName: "Alex", LastName: "Johnson" }}]);
    const u2 = await base.table("Users").create([{ fields: { Email: "client@dj.com", FirstName: "Sarah", LastName: "Smith" }}]);
    console.log("✓ Users created");
    
    // Packages
    const p1 = await base.table("Packages").create([{ fields: { Name: "Wedding Premium", BasePrice: "1500" }}]);
    const p2 = await base.table("Packages").create([{ fields: { Name: "Birthday Bash", BasePrice: "800" }}]);
    console.log("✓ Packages created");
    
    // Leads
    await base.table("Leads").create([{ fields: { Name: "Michael Rodriguez", Email: "michael@demo.com" }}]);
    console.log("✓ Leads created");
    
    // Events
    const d = new Date();
    d.setDate(d.getDate() + 60);
    await base.table("Events").create([{ fields: { Name: "Wedding Reception", Venue: "Grand Ballroom", EventDate: d.toISOString().split('T')[0], GroupPin: "1234" }}]);
    console.log("✓ Events created");
    
    // Music Requests
    await base.table("MusicRequests").create([{ fields: { Title: "Levitating", Artist: "Dua Lipa" }}]);
    console.log("✓ Music requests created");
    
    console.log("\n✅ Done! Admin: admin@dj.com | Guest PIN: 1234\n");
    process.exit(0);
  } catch (error: any) {
    console.error("Error:", error.message);
    process.exit(1);
  }
}

seed();
