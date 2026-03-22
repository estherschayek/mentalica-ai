import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ distressTypeId: string }> }
) {
  try {
    const { distressTypeId } = await params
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

    const doc = await prisma.distressType.update({
      where: { distressTypeId },
      data: {
        distressDescription,
        lastActivityDate: new Date(),
      },
    })

    return NextResponse.json({
      id: doc.distressTypeId,
      description: doc.distressDescription,
      lastActivityDate: doc.lastActivityDate,
    })
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return NextResponse.json(
        { error: "Distress type not found" },
        { status: 404 }
      )
    }
    console.error("PUT /api/distress-types/[distressTypeId]", e)
    return NextResponse.json(
      { error: "Failed to update distress type" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ distressTypeId: string }> }
) {
  try {
    const { distressTypeId } = await params

    await prisma.distressType.delete({
      where: { distressTypeId },
    })

    return NextResponse.json({ success: true })
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return NextResponse.json(
        { error: "Distress type not found" },
        { status: 404 }
      )
    }
    console.error("DELETE /api/distress-types/[distressTypeId]", e)
    return NextResponse.json(
      { error: "Failed to delete distress type" },
      { status: 500 }
    )
  }
}
