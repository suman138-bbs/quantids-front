import { prisma }
from "@/lib/prisma";

export default async function TrialsPage() {
  const trials =
    await prisma.trialBooking.findMany(
      {
        orderBy: {
          createdAt:
            "desc",
        },
      }
    );

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          Trial Leads
        </h1>

        <p className="text-muted-foreground">
          Manage admissions
          and trial classes.
        </p>
      </div>

      <div className="overflow-hidden rounded-[32px] border bg-card">
        <table className="w-full">
          <thead className="border-b bg-muted/40">
            <tr>
              <th className="p-5 text-left">
                Parent
              </th>

              <th className="text-left">
                Child
              </th>

              <th className="text-left">
                Program
              </th>

              <th className="text-left">
                Grade
              </th>

              <th className="text-left">
                Schedule
              </th>

              <th className="text-left">
                Status
              </th>

              <th className="text-left">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {trials.map(
              (trial) => (
                <tr
                  key={trial.id}
                  className="border-b"
                >
                  <td className="p-5">
                    <div>
                      <p className="font-semibold">
                        {
                          trial.parentName
                        }
                      </p>

                      <p className="text-sm text-muted-foreground">
                        {
                          trial.phone
                        }
                      </p>
                    </div>
                  </td>

                  <td>
                    {
                      trial.childName
                    }
                  </td>

                  <td>
                    {
                      trial.program
                    }
                  </td>

                  <td>
                    {
                      trial.grade
                    }
                  </td>

                  <td>
                    <div>
                      <p>
                        {
                          trial.trialDate
                        }
                      </p>

                      <p className="text-sm text-muted-foreground">
                        {
                          trial.trialTime
                        }
                      </p>
                    </div>
                  </td>

                  <td>
                    <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                      {
                        trial.status
                      }
                    </span>
                  </td>

                  <td>
                    <div className="flex gap-3">
                      <a
                        href={`tel:${trial.phone}`}
                      >
                        📞
                      </a>

                      <a
                        href={`https://wa.me/977${trial.phone}`}
                        target="_blank"
                      >
                        💬
                      </a>
                    </div>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}