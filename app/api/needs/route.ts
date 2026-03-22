import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const docs = await prisma.need.findMany({
      orderBy: { lastActivityDate: "desc" },
    })

    const list = docs.map((d) => ({
      id: d.needId,
      description: d.needDescription,
      lastActivityDate: d.lastActivityDate,
    }))

    return NextResponse.json(list)
  } catch (e) {
    console.error("GET /api/needs", e)
    return NextResponse.json(
      { error: "Failed to fetch needs" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const needDescription =
      typeof body.needDescription === "string"
        ? body.needDescription
        : String(body.description ?? "")

    if (!needDescription) {
      return NextResponse.json(
        { error: "needDescription (or description) is required" },
        { status: 400 }
      )
    }

    const count = await prisma.need.count()
    const needId = `NEED-${String(count + 1).padStart(3, "0")}`

    const doc = await prisma.need.create({
      data: {
        needDescription,
        needId,
        lastActivityDate: new Date(),
      },
    })

    return NextResponse.json({
      id: doc.needId,
      description: doc.needDescription,
      lastActivityDate: doc.lastActivityDate,
    })
  } catch (e) {
    console.error("POST /api/needs", e)
    return NextResponse.json(
      { error: "Failed to save need" },
      { status: 500 }
    )
  }
}

