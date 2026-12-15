import "dotenv/config";
import { prisma } from "../lib/prisma";

async function main() {
  const admin = await prisma.user.upsert({
    where: {
      email: "sumanbhandari9860@gmail.com",
    },

    update: {},

    create: {
      email: "sumanbhandari9860@gmail.com",
      name: "Suman Bhandari",
      role: "SUPER_ADMIN",
      isActive: true,
    },
  });

  console.log("✅ Admin Created");
  console.log(admin);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });