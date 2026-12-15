import { prisma }
from "@/lib/prisma";

export async function POST(
  req: Request
) {
  const body =
    await req.json();

  const user =
    await prisma.user.create(
      {
        data: {
          firebaseUid:
            body.firebaseUid,

          email:
            body.email,

          name:
            body.name,

          role:
            "SUPER_ADMIN",
        },
      }
    );

  return Response.json(
    user
  );
}