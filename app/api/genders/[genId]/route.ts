import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ genId: string }> }
) {
  try {
    const { genId } = await params
    const body = await request.json()
    const genderName =
      typeof body.genderName === "string"
        ? body.genderName
        : String(body.name ?? "")
    const noOfUsers =
      typeof body.noOfUsers === "number"
        ? body.noOfUsers
        : Number(body.numberOfUsers ?? 0)

    if (!genderName || Number.isNaN(noOfUsers)) {
      return NextResponse.json(
        {
          error:
            "genderName and noOfUsers (or name and numberOfUsers) are required",
        },
        { status: 400 }
      )
    }

    const doc = await prisma.gender.update({
      where: { genId },
      data: {
        genderName,
        noOfUsers,
        lastActivityDate: new Date(),
      },
    })

    return NextResponse.json({
      id: doc.genId,
      name: doc.genderName,
      numberOfUsers: doc.noOfUsers,
      lastActivityDate: doc.lastActivityDate,
    })
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return NextResponse.json({ error: "Gender not found" }, { status: 404 })
    }
    console.error("PUT /api/genders/[genId]", e)
    return NextResponse.json(
      { error: "Failed to update gender" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ genId: string }> }
) {
  try {
    const { genId } = await params

    await prisma.gender.delete({
      where: { genId },
    })

    return NextResponse.json({ success: true })
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return NextResponse.json({ error: "Gender not found" }, { status: 404 })
    }
    console.error("DELETE /api/genders/[genId]", e)
    return NextResponse.json(
      { error: "Failed to delete gender" },
      { status: 500 }
    )
  }
}
