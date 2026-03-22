import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ emotionId: string }> }
) {
  try {
    const { emotionId } = await params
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

    const doc = await prisma.emotion.update({
      where: { emotionId },
      data: {
        emotionDescription,
        lastActivityDate: new Date(),
      },
    })

    return NextResponse.json({
      id: doc.emotionId,
      description: doc.emotionDescription,
      lastActivityDate: doc.lastActivityDate,
    })
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return NextResponse.json({ error: "Emotion not found" }, { status: 404 })
    }
    console.error("PUT /api/emotions/[emotionId]", e)
    return NextResponse.json(
      { error: "Failed to update emotion" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ emotionId: string }> }
) {
  try {
    const { emotionId } = await params

    await prisma.emotion.delete({
      where: { emotionId },
    })

    return NextResponse.json({ success: true })
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return NextResponse.json({ error: "Emotion not found" }, { status: 404 })
    }
    console.error("DELETE /api/emotions/[emotionId]", e)
    return NextResponse.json(
      { error: "Failed to delete emotion" },
      { status: 500 }
    )
  }
}
