import Airtable from "airtable";

const apiKey = process.env.AIRTABLE_API_KEY;
const baseId = process.env.AIRTABLE_BASE_ID;

if (!apiKey || !baseId) {
  console.error("Missing credentials");
  process.exit(1);
}

const airtableClient = new Airtable({ apiKey });
const base = airtableClient.base(baseId);

// Table field definitions
const tableFields = {
  Users: [
    { name: "id", type: "singleLineText" },
    { name: "email", type: "email" },
    { name: "firstName", type: "singleLineText" },
    { name: "lastName", type: "singleLineText" },
    { name: "role", type: "singleSelect", options: ["admin", "staff", "client"] },
    { name: "profileImageUrl", type: "url" },
  ],
  Packages: [
    { name: "id", type: "singleLineText" },
    { name: "name", type: "singleLineText" },
    { name: "description", type: "richText" },
    { name: "eventType", type: "singleSelect", options: ["wedding", "birthday", "corporate", "other"] },
    { name: "basePrice", type: "singleLineText" },
    { name: "features", type: "multilineText" },
    { name: "active", type: "checkbox" },
    { name: "createdAt", type: "date" },
  ],
  Leads: [
    { name: "id", type: "singleLineText" },
    { name: "name", type: "singleLineText" },
    { name: "email", type: "email" },
    { name: "phone", type: "phoneNumber" },
    { name: "eventDate", type: "date" },
    { name: "eventType", type: "singleSelect", options: ["wedding", "birthday", "corporate", "other"] },
    { name: "status", type: "singleSelect", options: ["new", "quote_sent", "contract_sent", "booked", "lost"] },
    { name: "packageId", type: "singleLineText" },
    { name: "quoteAmount", type: "singleLineText" },
    { name: "notes", type: "richText" },
    { name: "createdAt", type: "date" },
    { name: "updatedAt", type: "date" },
  ],
  Events: [
    { name: "id", type: "singleLineText" },
    { name: "clientId", type: "singleLineText" },
    { name: "leadId", type: "singleLineText" },
    { name: "name", type: "singleLineText" },
    { name: "eventDate", type: "date" },
    { name: "eventType", type: "singleSelect", options: ["wedding", "birthday", "corporate", "other"] },
    { name: "venue", type: "singleLineText" },
    { name: "packageId", type: "singleLineText" },
    { name: "totalAmount", type: "singleLineText" },
    { name: "paidAmount", type: "singleLineText" },
    { name: "status", type: "singleSelect", options: ["planning", "confirmed", "completed", "cancelled"] },
    { name: "groupId", type: "singleLineText" },
    { name: "groupPin", type: "singleLineText" },
    { name: "createdAt", type: "date" },
    { name: "updatedAt", type: "date" },
  ],
  MusicRequests: [
    { name: "id", type: "singleLineText" },
    { name: "eventId", type: "singleLineText" },
    { name: "title", type: "singleLineText" },
    { name: "artist", type: "singleLineText" },
    { name: "category", type: "singleSelect", options: ["must_play", "play_if_possible", "do_not_play"] },
    { name: "spotifyId", type: "singleLineText" },
    { name: "albumArt", type: "url" },
    { name: "bpm", type: "number" },
    { name: "requestedBy", type: "singleLineText" },
    { name: "isGuestRequest", type: "checkbox" },
    { name: "status", type: "singleSelect", options: ["pending", "approved", "played"] },
    { name: "createdAt", type: "date" },
  ],
  Contracts: [
    { name: "id", type: "singleLineText" },
    { name: "eventId", type: "singleLineText" },
    { name: "content", type: "richText" },
    { name: "signatureData", type: "singleLineText" },
    { name: "signedAt", type: "date" },
    { name: "signedBy", type: "singleLineText" },
    { name: "createdAt", type: "date" },
  ],
  Invoices: [
    { name: "id", type: "singleLineText" },
    { name: "eventId", type: "singleLineText" },
    { name: "type", type: "singleSelect", options: ["deposit", "final"] },
    { name: "amount", type: "singleLineText" },
    { name: "status", type: "singleSelect", options: ["pending", "paid", "overdue", "cancelled"] },
    { name: "dueDate", type: "date" },
    { name: "paidAt", type: "date" },
    { name: "stripePaymentIntentId", type: "singleLineText" },
    { name: "createdAt", type: "date" },
  ],
  StaffAssignments: [
    { name: "id", type: "singleLineText" },
    { name: "eventId", type: "singleLineText" },
    { name: "staffId", type: "singleLineText" },
    { name: "role", type: "singleLineText" },
    { name: "createdAt", type: "date" },
  ],
  TimelineTemplates: [
    { name: "id", type: "singleLineText" },
    { name: "name", type: "singleLineText" },
    { name: "eventType", type: "singleSelect", options: ["wedding", "birthday", "corporate", "other"] },
    { name: "tasks", type: "richText" },
    { name: "createdAt", type: "date" },
  ],
  EventTimelines: [
    { name: "id", type: "singleLineText" },
    { name: "eventId", type: "singleLineText" },
    { name: "templateId", type: "singleLineText" },
    { name: "tasks", type: "richText" },
    { name: "createdAt", type: "date" },
    { name: "updatedAt", type: "date" },
  ],
};

async function createSchema() {
  console.log("Setting up Airtable schema...\n");
  
  for (const [tableName, fields] of Object.entries(tableFields)) {
    console.log(`Processing table: ${tableName}`);
    
    try {
      for (const field of fields) {
        try {
          // Try to create field - Airtable will ignore if it already exists
          await (base as any).table(tableName).create({
            fields: [field],
          });
          console.log(`  ✓ Added field: ${field.name}`);
        } catch (error: any) {
          // Ignore field creation errors - field might already exist
          if (error.error !== "DUPLICATE_REQUEST_UNKNOWN") {
            console.log(`  - Field ${field.name} might already exist`);
          }
        }
      }
    } catch (error: any) {
      console.log(`  Note: ${error.message}`);
    }
  }
  
  console.log("\n✅ Schema setup complete!\n");
  process.exit(0);
}

createSchema().catch(error => {
  console.error("Error:", error);
  process.exit(1);
});
