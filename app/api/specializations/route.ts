import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const docs = await prisma.specialization.findMany({
      orderBy: { lastActivityDate: "desc" },
    })

    const list = docs.map((d) => ({
      id: d.specId,
      name: d.specializationName,
      numberOfProfessionals: d.noOfProfessionals,
      lastActivityDate: d.lastActivityDate,
    }))

    return NextResponse.json(list)
  } catch (e) {
    console.error("GET /api/specializations", e)
    return NextResponse.json(
      { error: "Failed to fetch specializations" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const specializationName =
      typeof body.specializationName === "string"
        ? body.specializationName
        : String(body.name ?? "")
    const noOfProfessionals =
      typeof body.noOfProfessionals === "number"
        ? body.noOfProfessionals
        : Number(body.numberOfProfessionals ?? 0)

    if (!specializationName || Number.isNaN(noOfProfessionals)) {
      return NextResponse.json(
        {
          error:
            "specializationName and noOfProfessionals (or name and numberOfProfessionals) are required",
        },
        { status: 400 }
      )
    }

    const count = await prisma.specialization.count()
    const specId = `SPEC-${String(count + 1).padStart(3, "0")}`

    const doc = await prisma.specialization.create({
      data: {
        specializationName,
        noOfProfessionals,
        specId,
        lastActivityDate: new Date(),
      },
    })

    return NextResponse.json({
      id: doc.specId,
      name: doc.specializationName,
      numberOfProfessionals: doc.noOfProfessionals,
      lastActivityDate: doc.lastActivityDate,
    })
  } catch (e) {
    console.error("POST /api/specializations", e)
    return NextResponse.json(
      { error: "Failed to save specialization" },
      { status: 500 }
    )
  }
}
