import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ needId: string }> }
) {
  try {
    const { needId } = await params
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

    const doc = await prisma.need.update({
      where: { needId },
      data: {
        needDescription,
        lastActivityDate: new Date(),
      },
    })

    return NextResponse.json({
      id: doc.needId,
      description: doc.needDescription,
      lastActivityDate: doc.lastActivityDate,
    })
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return NextResponse.json({ error: "Need not found" }, { status: 404 })
    }
    console.error("PUT /api/needs/[needId]", e)
    return NextResponse.json(
      { error: "Failed to update need" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ needId: string }> }
) {
  try {
    const { needId } = await params

    await prisma.need.delete({
      where: { needId },
    })

    return NextResponse.json({ success: true })
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return NextResponse.json({ error: "Need not found" }, { status: 404 })
    }
    console.error("DELETE /api/needs/[needId]", e)
    return NextResponse.json(
      { error: "Failed to delete need" },
      { status: 500 }
    )
  }
}
