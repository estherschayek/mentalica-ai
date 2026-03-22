import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ specId: string }> }
) {
  try {
    const { specId } = await params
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

    const doc = await prisma.specialization.update({
      where: { specId },
      data: {
        specializationName,
        noOfProfessionals,
        lastActivityDate: new Date(),
      },
    })

    return NextResponse.json({
      id: doc.specId,
      name: doc.specializationName,
      numberOfProfessionals: doc.noOfProfessionals,
      lastActivityDate: doc.lastActivityDate,
    })
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return NextResponse.json(
        { error: "Specialization not found" },
        { status: 404 }
      )
    }
    console.error("PUT /api/specializations/[specId]", e)
    return NextResponse.json(
      { error: "Failed to update specialization" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ specId: string }> }
) {
  try {
    const { specId } = await params

    await prisma.specialization.delete({
      where: { specId },
    })

    return NextResponse.json({ success: true })
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return NextResponse.json(
        { error: "Specialization not found" },
        { status: 404 }
      )
    }
    console.error("DELETE /api/specializations/[specId]", e)
    return NextResponse.json(
      { error: "Failed to delete specialization" },
      { status: 500 }
    )
  }
}
