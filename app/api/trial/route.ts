import { prisma }
from "@/lib/prisma";

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const booking =
      await prisma.trialBooking.create(
        {
          data: {
            parentName:
              body.parentName,

            childName:
              body.childName,

            phone:
              body.phone,

            email:
              body.email,

            grade:
              body.grade,

            program:
              body.program,

            trialDate:
              body.trialDate,

            trialTime:
              body.trialTime,
          },
        }
      );

    return Response.json(
      booking
    );
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        error:
          "Failed to create booking",
      },
      {
        status: 500,
      }
    );
  }
}