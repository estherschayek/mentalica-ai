import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const docs = await prisma.institution.findMany({
      orderBy: { lastActivityDate: "desc" },
    })

    const list = docs.map((d) => ({
      id: d.instId,
      name: d.institutionName,
      numberOfTherapists: d.noOfTherapists,
      lastActivityDate: d.lastActivityDate,
    }))

    return NextResponse.json(list)
  } catch (e) {
    console.error("GET /api/institutions", e)
    return NextResponse.json(
      { error: "Failed to fetch institutions" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const institutionName =
      typeof body.institutionName === "string"
        ? body.institutionName
        : String(body.name ?? "")
    const noOfTherapists =
      typeof body.noOfTherapists === "number"
        ? body.noOfTherapists
        : Number(body.numberOfTherapists ?? 0)

    if (!institutionName || Number.isNaN(noOfTherapists)) {
      return NextResponse.json(
        {
          error:
            "institutionName and noOfTherapists (or name and numberOfTherapists) are required",
        },
        { status: 400 }
      )
    }

    const count = await prisma.institution.count()
    const instId = `INST-${String(count + 1).padStart(3, "0")}`

    const doc = await prisma.institution.create({
      data: {
        institutionName,
        noOfTherapists,
        instId,
        lastActivityDate: new Date(),
      },
    })

    return NextResponse.json({
      id: doc.instId,
      name: doc.institutionName,
      numberOfTherapists: doc.noOfTherapists,
      lastActivityDate: doc.lastActivityDate,
    })
  } catch (e) {
    console.error("POST /api/institutions", e)
    return NextResponse.json(
      { error: "Failed to save institution" },
      { status: 500 }
    )
  }
}
