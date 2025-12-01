import Airtable from "airtable";

const apiKey = process.env.AIRTABLE_API_KEY;
const baseId = process.env.AIRTABLE_BASE_ID;

console.log("API Key set:", !!apiKey);
console.log("Base ID set:", !!baseId);

if (apiKey && baseId) {
  console.log("\nAttempting to connect to Airtable...");
  console.log("Base ID:", baseId);
  
  try {
    const airtableClient = new Airtable({ apiKey });
    const base = airtableClient.base(baseId);
    
    // Try to list tables
    base.table("Users").select({ maxRecords: 1 }).all()
      .then(() => {
        console.log("✓ Successfully connected to Airtable base!");
        process.exit(0);
      })
      .catch((error: any) => {
        console.log("✗ Connection failed:");
        console.log("  Error:", error.error);
        console.log("  Message:", error.message);
        console.log("  Status:", error.statusCode);
        process.exit(1);
      });
  } catch (error) {
    console.log("Error initializing Airtable:", error);
    process.exit(1);
  }
} else {
  console.log("Missing credentials!");
  process.exit(1);
}
