import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const docs = await prisma.ageGroup.findMany({
      orderBy: { lastActivityDate: "desc" },
    })

    const list = docs.map((d) => ({
      id: d.ageGroupId,
      description: d.description,
      fromBirthYear: d.fromYear,
      toBirthYear: d.toYear,
      lastActivityDate: d.lastActivityDate,
    }))

    return NextResponse.json(list)
  } catch (e) {
    console.error("GET /api/age-groups", e)
    return NextResponse.json(
      { error: "Failed to fetch age groups" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const description =
      typeof body.description === "string"
        ? body.description
        : String(body.ageGroupDescription ?? "")
    const fromYear =
      typeof body.fromYear === "number"
        ? body.fromYear
        : Number(body.fromBirthYear ?? body.from ?? 0)
    const toYear =
      typeof body.toYear === "number"
        ? body.toYear
        : Number(body.toBirthYear ?? body.to ?? 0)

    if (!description || Number.isNaN(fromYear) || Number.isNaN(toYear)) {
      return NextResponse.json(
        {
          error:
            "description, fromYear and toYear (or description, fromBirthYear, toBirthYear) are required",
        },
        { status: 400 }
      )
    }

    const count = await prisma.ageGroup.count()
    const ageGroupId = `AGE-${String(count + 1).padStart(3, "0")}`

    const doc = await prisma.ageGroup.create({
      data: {
        description,
        fromYear,
        toYear,
        ageGroupId,
        lastActivityDate: new Date(),
      },
    })

    return NextResponse.json({
      id: doc.ageGroupId,
      description: doc.description,
      fromBirthYear: doc.fromYear,
      toBirthYear: doc.toYear,
      lastActivityDate: doc.lastActivityDate,
    })
  } catch (e) {
    console.error("POST /api/age-groups", e)
    return NextResponse.json(
      { error: "Failed to save age group" },
      { status: 500 }
    )
  }
}
