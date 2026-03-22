import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ instId: string }> }
) {
  try {
    const { instId } = await params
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

    const doc = await prisma.institution.update({
      where: { instId },
      data: {
        institutionName,
        noOfTherapists,
        lastActivityDate: new Date(),
      },
    })

    return NextResponse.json({
      id: doc.instId,
      name: doc.institutionName,
      numberOfTherapists: doc.noOfTherapists,
      lastActivityDate: doc.lastActivityDate,
    })
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return NextResponse.json(
        { error: "Institution not found" },
        { status: 404 }
      )
    }
    console.error("PUT /api/institutions/[instId]", e)
    return NextResponse.json(
      { error: "Failed to update institution" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ instId: string }> }
) {
  try {
    const { instId } = await params

    await prisma.institution.delete({
      where: { instId },
    })

    return NextResponse.json({ success: true })
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return NextResponse.json(
        { error: "Institution not found" },
        { status: 404 }
      )
    }
    console.error("DELETE /api/institutions/[instId]", e)
    return NextResponse.json(
      { error: "Failed to delete institution" },
      { status: 500 }
    )
  }
}
