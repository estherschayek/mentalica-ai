import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ ageGroupId: string }> }
) {
  try {
    const { ageGroupId } = await params
    const body = await request.json()
    const description =
      typeof body.description === "string"
        ? body.description
        : String(body.ageGroupDescription ?? "")
    const fromYear =
      typeof body.fromYear === "number"
        ? body.fromYear
        : Number(body.fromBirthYear ?? body.from ?? 0)
    const toYear =
      typeof body.toYear === "number"
        ? body.toYear
        : Number(body.toBirthYear ?? body.to ?? 0)

    if (!description || Number.isNaN(fromYear) || Number.isNaN(toYear)) {
      return NextResponse.json(
        {
          error:
            "description, fromYear and toYear (or description, fromBirthYear, toBirthYear) are required",
        },
        { status: 400 }
      )
    }

    const doc = await prisma.ageGroup.update({
      where: { ageGroupId },
      data: {
        description,
        fromYear,
        toYear,
        lastActivityDate: new Date(),
      },
    })

    return NextResponse.json({
      id: doc.ageGroupId,
      description: doc.description,
      fromBirthYear: doc.fromYear,
      toBirthYear: doc.toYear,
      lastActivityDate: doc.lastActivityDate,
    })
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return NextResponse.json(
        { error: "Age group not found" },
        { status: 404 }
      )
    }
    console.error("PUT /api/age-groups/[ageGroupId]", e)
    return NextResponse.json(
      { error: "Failed to update age group" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ ageGroupId: string }> }
) {
  try {
    const { ageGroupId } = await params

    await prisma.ageGroup.delete({
      where: { ageGroupId },
    })

    return NextResponse.json({ success: true })
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return NextResponse.json(
        { error: "Age group not found" },
        { status: 404 }
      )
    }
    console.error("DELETE /api/age-groups/[ageGroupId]", e)
    return NextResponse.json(
      { error: "Failed to delete age group" },
      { status: 500 }
    )
  }
}
