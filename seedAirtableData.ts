import { airtableStorage } from "./server/airtableStorage";
import { v4 as uuidv4 } from "uuid";

async function seed() {
  try {
    console.log("Seeding Airtable demo data...\n");

    // Create admin user
    const adminId = uuidv4();
    const adminUser = await airtableStorage.upsertUser({
      id: adminId,
      email: "admin@example.com",
      firstName: "Demo",
      lastName: "Admin",
      role: "admin",
    });
    console.log("✓ Admin user created:");
    console.log(`  Email: admin@example.com`);
    console.log(`  Role: Admin\n`);

    // Create client user
    const clientId = uuidv4();
    const clientUser = await airtableStorage.upsertUser({
      id: clientId,
      email: "client@example.com",
      firstName: "Demo",
      lastName: "Client",
      role: "client",
    });
    console.log("✓ Client user created:");
    console.log(`  Email: client@example.com`);
    console.log(`  Role: Client\n`);

    // Create a package
    const packageId = uuidv4();
    const pkg = await airtableStorage.createPackage({
      name: "Wedding Premium",
      description: "Complete wedding DJ package",
      eventType: "wedding",
      basePrice: "1500",
      features: ["4-hour service", "MC services", "Lighting", "Sound system"],
    });
    console.log("✓ Package created:");
    console.log(`  Name: Wedding Premium`);
    console.log(`  Price: $1500\n`);

    // Create a lead
    const leadId = uuidv4();
    const lead = await airtableStorage.createLead({
      name: "John Smith",
      email: "john@example.com",
      phone: "(555) 123-4567",
      eventDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
      eventType: "wedding",
      status: "new",
      packageId: pkg.id,
      notes: "Demo wedding event",
    });
    console.log("✓ Lead created:");
    console.log(`  Name: John Smith`);
    console.log(`  Email: john@example.com\n`);

    // Create an event
    const groupId = uuidv4();
    const event = await airtableStorage.createEvent({
      clientId,
      leadId: lead.id,
      name: "Smith Wedding Reception",
      eventDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
      eventType: "wedding",
      venue: "The Grand Ballroom",
      packageId: pkg.id,
      totalAmount: "1800",
      paidAmount: "900",
      status: "confirmed",
      groupId,
      groupPin: "1234",
    });
    console.log("✓ Event created:");
    console.log(`  Name: Smith Wedding Reception`);
    console.log(`  Venue: The Grand Ballroom`);
    console.log(`  Guest PIN: 1234`);
    console.log(`  Amount: $1800 (50% paid)\n`);

    // Create music requests
    await airtableStorage.createMusicRequest({
      eventId: event.id,
      title: "Perfect",
      artist: "Ed Sheeran",
      category: "must_play",
      requestedBy: "John",
      isGuestRequest: true,
    });

    await airtableStorage.createMusicRequest({
      eventId: event.id,
      title: "Uptown Funk",
      artist: "Mark Ronson ft. Bruno Mars",
      category: "play_if_possible",
      requestedBy: "Guest",
      isGuestRequest: true,
    });

    console.log("✓ Music requests created for the event\n");

    // Create a contract
    await airtableStorage.createContract({
      eventId: event.id,
      content: "<h2>DJ Services Agreement</h2><p>This agreement confirms professional DJ services for your event...</p>",
    });

    console.log("✓ Contract created for the event\n");

    console.log("=" .repeat(50));
    console.log("\n✅ Demo data successfully seeded to Airtable!\n");
    console.log("LOGIN CREDENTIALS:");
    console.log("─".repeat(50));
    console.log("Admin User:");
    console.log("  Email: admin@example.com");
    console.log("  (Login via Replit Auth)\n");
    console.log("Client User:");
    console.log("  Email: client@example.com");
    console.log("  (Login via Replit Auth)\n");
    console.log("Guest Access:");
    console.log("  Group ID: " + groupId);
    console.log("  PIN: 1234\n");
    console.log("=" .repeat(50));

    process.exit(0);
  } catch (error) {
    console.error("Error seeding Airtable data:", error);
    process.exit(1);
  }
}

seed();
