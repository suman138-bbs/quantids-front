import { prisma }
from "@/lib/prisma";

export async function GET(
  req: Request
) {
  const { searchParams } =
    new URL(req.url);

  const uid =
    searchParams.get(
      "uid"
    );

  if (!uid) {
    return Response.json(
      {
        error:
          "No uid",
      },
      {
        status: 400,
      }
    );
  }

  const user =
    await prisma.user.findUnique(
      {
        where: {
          firebaseUid:
            uid,
        },
      }
    );

  return Response.json(
    user
  );
}