import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const docs = await prisma.gender.findMany({
      orderBy: { lastActivityDate: "desc" },
    })

    const list = docs.map((d) => ({
      id: d.genId,
      name: d.genderName,
      numberOfUsers: d.noOfUsers,
      lastActivityDate: d.lastActivityDate,
    }))

    return NextResponse.json(list)
  } catch (e) {
    console.error("GET /api/genders", e)
    return NextResponse.json(
      { error: "Failed to fetch genders" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const genderName =
      typeof body.genderName === "string"
        ? body.genderName
        : String(body.name ?? "")
    const noOfUsers =
      typeof body.noOfUsers === "number"
        ? body.noOfUsers
        : Number(body.numberOfUsers ?? 0)

    if (!genderName || Number.isNaN(noOfUsers)) {
      return NextResponse.json(
        {
          error:
            "genderName and noOfUsers (or name and numberOfUsers) are required",
        },
        { status: 400 }
      )
    }

    const count = await prisma.gender.count()
    const genId = `GEN-${String(count + 1).padStart(3, "0")}`

    const doc = await prisma.gender.create({
      data: {
        genderName,
        noOfUsers,
        genId,
        lastActivityDate: new Date(),
      },
    })

    return NextResponse.json({
      id: doc.genId,
      name: doc.genderName,
      numberOfUsers: doc.noOfUsers,
      lastActivityDate: doc.lastActivityDate,
    })
  } catch (e) {
    console.error("POST /api/genders", e)
    return NextResponse.json(
      { error: "Failed to save gender" },
      { status: 500 }
    )
  }
}
