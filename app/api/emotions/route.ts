import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const docs = await prisma.emotion.findMany({
      orderBy: { lastActivityDate: "desc" },
    })

    const list = docs.map((d) => ({
      id: d.emotionId,
      description: d.emotionDescription,
      lastActivityDate: d.lastActivityDate,
    }))

    return NextResponse.json(list)
  } catch (e) {
    console.error("GET /api/emotions", e)
    return NextResponse.json(
      { error: "Failed to fetch emotions" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const emotionDescription =
      typeof body.emotionDescription === "string"
        ? body.emotionDescription
        : String(body.description ?? "")

    if (!emotionDescription) {
      return NextResponse.json(
        { error: "emotionDescription (or description) is required" },
        { status: 400 }
      )
    }

    const count = await prisma.emotion.count()
    const emotionId = `EMO-${String(count + 1).padStart(3, "0")}`

    const doc = await prisma.emotion.create({
      data: {
        emotionDescription,
        emotionId,
        lastActivityDate: new Date(),
      },
    })

    return NextResponse.json({
      id: doc.emotionId,
      description: doc.emotionDescription,
      lastActivityDate: doc.lastActivityDate,
    })
  } catch (e) {
    console.error("POST /api/emotions", e)
    return NextResponse.json(
      { error: "Failed to save emotion" },
      { status: 500 }
    )
  }
}
