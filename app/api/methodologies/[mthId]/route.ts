import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ mthId: string }> }
) {
  try {
    const { mthId } = await params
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

    const doc = await prisma.methodology.update({
      where: { mthId },
      data: {
        methodologyName,
        noOfPractitioners,
        lastActivityDate: new Date(),
      },
    })

    return NextResponse.json({
      id: doc.mthId,
      name: doc.methodologyName,
      numberOfPractitioners: doc.noOfPractitioners,
      lastActivityDate: doc.lastActivityDate,
    })
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return NextResponse.json(
        { error: "Methodology not found" },
        { status: 404 }
      )
    }
    console.error("PUT /api/methodologies/[mthId]", e)
    return NextResponse.json(
      { error: "Failed to update methodology" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ mthId: string }> }
) {
  try {
    const { mthId } = await params

    await prisma.methodology.delete({
      where: { mthId },
    })

    return NextResponse.json({ success: true })
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return NextResponse.json(
        { error: "Methodology not found" },
        { status: 404 }
      )
    }
    console.error("DELETE /api/methodologies/[mthId]", e)
    return NextResponse.json(
      { error: "Failed to delete methodology" },
      { status: 500 }
    )
  }
}
