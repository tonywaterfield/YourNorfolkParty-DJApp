import { storage } from "./server/storage";
import { v4 as uuidv4 } from "uuid";

const adminId = "admin-user-id";
const clientId = "client-user-id";

async function seed() {
  try {
    console.log("Seeding demo data...");

    // Create admin user
    const adminUser = await storage.upsertUser({
      id: adminId,
      email: "admin@djpartyplanner.com",
      firstName: "DJ",
      lastName: "Admin",
      role: "admin",
    });
    console.log("✓ Created admin user:", adminUser.email);

    // Create client user
    const clientUser = await storage.upsertUser({
      id: clientId,
      email: "client@example.com",
      firstName: "Sarah",
      lastName: "Johnson",
      role: "client",
    });
    console.log("✓ Created client user:", clientUser.email);

    // Create DJ packages
    const weddingPackage = await storage.createPackage({
      name: "Wedding Premium",
      description: "Full wedding DJ service with MC, lighting, and dance floor setup",
      eventType: "wedding",
      basePrice: "1500",
      features: ["4-hour DJ service", "Professional MC services", "Uplighting and effects", "Dance floor setup", "Custom playlist consultation", "Equipment provided"],
    });
    console.log("✓ Created Wedding Premium package: $1500");

    const birthdayPackage = await storage.createPackage({
      name: "Birthday Basic",
      description: "Fun birthday party DJ service with music and basic lighting",
      eventType: "birthday",
      basePrice: "600",
      features: ["3-hour DJ service", "Basic uplighting", "Mic for announcements", "Popular party hits playlist"],
    });
    console.log("✓ Created Birthday Basic package: $600");

    const corporatePackage = await storage.createPackage({
      name: "Corporate Standard",
      description: "Professional DJ for corporate events, conferences, and galas",
      eventType: "corporate",
      basePrice: "1200",
      features: ["4-hour service", "Background music or dance floor setup", "Professional sound system", "MC services available", "Custom corporate playlist"],
    });
    console.log("✓ Created Corporate Standard package: $1200");

    // Create sample leads
    const lead1 = await storage.createLead({
      name: "Michael Torres",
      email: "michael@email.com",
      phone: "(555) 123-4567",
      eventDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
      eventType: "wedding",
      status: "new",
      packageId: weddingPackage.id,
      notes: "Wedding on June 15th, 200 guests, outdoor venue",
    });
    console.log("✓ Created lead: Michael Torres (Wedding)");

    const lead2 = await storage.createLead({
      name: "Emma Davis",
      email: "emma@email.com",
      phone: "(555) 234-5678",
      eventDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      eventType: "birthday",
      status: "quote_sent",
      packageId: birthdayPackage.id,
      quoteAmount: "650",
      notes: "15-year-old birthday party, 50 guests",
    });
    console.log("✓ Created lead: Emma Davis (Birthday) - quote sent");

    const lead3 = await storage.createLead({
      name: "Robert Chen",
      email: "robert@company.com",
      phone: "(555) 345-6789",
      eventDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
      eventType: "corporate",
      status: "contract_sent",
      packageId: corporatePackage.id,
      quoteAmount: "1400",
      notes: "Annual company gala, 300 guests, formal event",
    });
    console.log("✓ Created lead: Robert Chen (Corporate) - contract sent");

    // Create sample events
    const groupId1 = uuidv4();
    const event1 = await storage.createEvent({
      clientId,
      leadId: lead1.id,
      name: "Torres Wedding Celebration",
      eventDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
      eventType: "wedding",
      venue: "The Grand Ballroom, Downtown",
      packageId: weddingPackage.id,
      totalAmount: "1800",
      paidAmount: "900",
      status: "confirmed",
      groupId: groupId1,
      groupPin: "1234",
    });
    console.log("✓ Created event: Torres Wedding (50% paid)");

    const groupId2 = uuidv4();
    const event2 = await storage.createEvent({
      clientId,
      leadId: lead2.id,
      name: "Emma's Sweet 15",
      eventDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      eventType: "birthday",
      venue: "Community Center, Riverside",
      packageId: birthdayPackage.id,
      totalAmount: "650",
      paidAmount: "0",
      status: "planning",
      groupId: groupId2,
      groupPin: "5678",
    });
    console.log("✓ Created event: Emma's Sweet 15 (unpaid)");

    // Add music requests for event 1
    await storage.createMusicRequest({
      eventId: event1.id,
      title: "Perfect",
      artist: "Ed Sheeran",
      category: "must_play",
      requestedBy: "Sarah",
      isGuestRequest: true,
    });

    await storage.createMusicRequest({
      eventId: event1.id,
      title: "Uptown Funk",
      artist: "Mark Ronson ft. Bruno Mars",
      category: "play_if_possible",
      requestedBy: "Michael",
      isGuestRequest: true,
    });

    await storage.createMusicRequest({
      eventId: event1.id,
      title: "Baby Shark",
      artist: "Pinkfong",
      category: "do_not_play",
      requestedBy: "Admin",
    });

    console.log("✓ Created music requests for wedding event");

    // Create a sample contract
    await storage.createContract({
      eventId: event1.id,
      content: "<h2>DJ Services Agreement</h2><p>This agreement confirms DJ services for your event on the specified date...</p>",
    });
    console.log("✓ Created sample contract");

    console.log("\n✅ Demo data seeding complete!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding demo data:", error);
    process.exit(1);
  }
}

seed();
