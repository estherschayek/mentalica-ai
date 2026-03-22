import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const docs = await prisma.distressType.findMany({
      orderBy: { lastActivityDate: "desc" },
    })

    const list = docs.map((d) => ({
      id: d.distressTypeId,
      description: d.distressDescription,
      lastActivityDate: d.lastActivityDate,
    }))

    return NextResponse.json(list)
  } catch (e) {
    console.error("GET /api/distress-types", e)
    return NextResponse.json(
      { error: "Failed to fetch distress types" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const distressDescription =
      typeof body.distressDescription === "string"
        ? body.distressDescription
        : String(body.description ?? "")

    if (!distressDescription) {
      return NextResponse.json(
        { error: "distressDescription (or description) is required" },
        { status: 400 }
      )
    }

    const count = await prisma.distressType.count()
    const distressTypeId = `DST-${String(count + 1).padStart(3, "0")}`

    const doc = await prisma.distressType.create({
      data: {
        distressDescription,
        distressTypeId,
        lastActivityDate: new Date(),
      },
    })

    return NextResponse.json({
      id: doc.distressTypeId,
      description: doc.distressDescription,
      lastActivityDate: doc.lastActivityDate,
    })
  } catch (e) {
    console.error("POST /api/distress-types", e)
    return NextResponse.json(
      { error: "Failed to save distress type" },
      { status: 500 }
    )
  }
}
