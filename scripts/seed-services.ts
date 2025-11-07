import { db } from "../server/db";
import { services } from "@shared/schema";

const sampleServices = [
  {
    title: "ISO 9001 - Quality Management",
    description: "Establish a framework to ensure consistent quality in products and services, enhancing customer satisfaction and operational efficiency through systematic quality management practices.",
    category: "iso-certification",
    icon: "shield",
    order: 0,
    active: true,
  },
  {
    title: "ISO 14001 - Environmental Management",
    description: "Implement an effective environmental management system to minimize environmental impact, ensure compliance with regulations, and demonstrate commitment to sustainability.",
    category: "iso-certification",
    icon: "shield",
    order: 1,
    active: true,
  },
  {
    title: "ISO 45001 - Occupational Health & Safety",
    description: "Create a safe and healthy workplace by implementing systematic occupational health and safety management, reducing workplace risks and preventing work-related injuries.",
    category: "iso-certification",
    icon: "shield",
    order: 2,
    active: true,
  },
  {
    title: "ISO 27001 - Information Security",
    description: "Protect sensitive information through comprehensive information security management systems, ensuring data confidentiality, integrity, and availability across your organization.",
    category: "iso-certification",
    icon: "shield",
    order: 3,
    active: true,
  },
  {
    title: "NAAC Accreditation Advisory",
    description: "Expert guidance for educational institutions seeking NAAC (National Assessment and Accreditation Council) accreditation, ensuring compliance with quality standards and improving academic excellence.",
    category: "accreditation",
    icon: "award",
    order: 4,
    active: true,
  },
  {
    title: "NBA Accreditation Advisory",
    description: "Comprehensive support for technical education programs pursuing NBA (National Board of Accreditation) accreditation, enhancing program quality and industry recognition.",
    category: "accreditation",
    icon: "award",
    order: 5,
    active: true,
  },
];

async function seedServices() {
  try {
    console.log("Starting services seeding...");
    
    for (const service of sampleServices) {
      await db.insert(services).values(service);
      console.log(`✓ Created service: ${service.title}`);
    }
    
    console.log("\n✓ Services seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding services:", error);
    process.exit(1);
  }
}

seedServices();
