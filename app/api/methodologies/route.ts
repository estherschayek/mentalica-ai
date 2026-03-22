import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const docs = await prisma.methodology.findMany({
      orderBy: { lastActivityDate: "desc" },
    })

    const list = docs.map((d) => ({
      id: d.mthId,
      name: d.methodologyName,
      numberOfPractitioners: d.noOfPractitioners,
      lastActivityDate: d.lastActivityDate,
    }))

    return NextResponse.json(list)
  } catch (e) {
    console.error("GET /api/methodologies", e)
    return NextResponse.json(
      { error: "Failed to fetch methodologies" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const methodologyName =
      typeof body.methodologyName === "string"
        ? body.methodologyName
        : String(body.name ?? "")
    const noOfPractitioners =
      typeof body.noOfPractitioners === "number"
        ? body.noOfPractitioners
        : Number(body.numberOfPractitioners ?? 0)

    if (!methodologyName || Number.isNaN(noOfPractitioners)) {
      return NextResponse.json(
        {
          error:
            "methodologyName and noOfPractitioners (or name and numberOfPractitioners) are required",
        },
        { status: 400 }
      )
    }

    const count = await prisma.methodology.count()
    const mthId = `MTH-${String(count + 1).padStart(3, "0")}`

    const doc = await prisma.methodology.create({
      data: {
        methodologyName,
        noOfPractitioners,
        mthId,
        lastActivityDate: new Date(),
      },
    })

    return NextResponse.json({
      id: doc.mthId,
      name: doc.methodologyName,
      numberOfPractitioners: doc.noOfPractitioners,
      lastActivityDate: doc.lastActivityDate,
    })
  } catch (e) {
    console.error("POST /api/methodologies", e)
    return NextResponse.json(
      { error: "Failed to save methodology" },
      { status: 500 }
    )
  }
}
