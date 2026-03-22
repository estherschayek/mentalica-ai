import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ orgId: string }> }
) {
  try {
    const { orgId } = await params
    const body = await request.json()
    const organizationDescription =
      typeof body.organizationDescription === "string"
        ? body.organizationDescription
        : String(body.description ?? "")
    const noOfUsers =
      typeof body.noOfUsers === "number"
        ? body.noOfUsers
        : Number(body.numberOfUsers ?? 0)

    if (!organizationDescription || Number.isNaN(noOfUsers)) {
      return NextResponse.json(
        { error: "organizationDescription and noOfUsers (or description and numberOfUsers) are required" },
        { status: 400 }
      )
    }

    const doc = await prisma.organization.update({
      where: { orgId },
      data: {
        organizationDescription,
        noOfUsers,
        lastActivityDate: new Date(),
      },
    })

    return NextResponse.json({
      id: doc.orgId,
      description: doc.organizationDescription,
      numberOfUsers: doc.noOfUsers,
      lastActivityDate: doc.lastActivityDate,
    })
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return NextResponse.json(
        { error: "Organization not found" },
        { status: 404 }
      )
    }
    console.error("PUT /api/organizations/[orgId]", e)
    return NextResponse.json(
      { error: "Failed to update organization" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ orgId: string }> }
) {
  try {
    const { orgId } = await params

    await prisma.organization.delete({
      where: { orgId },
    })

    return NextResponse.json({ success: true })
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return NextResponse.json(
        { error: "Organization not found" },
        { status: 404 }
      )
    }
    console.error("DELETE /api/organizations/[orgId]", e)
    return NextResponse.json(
      { error: "Failed to delete organization" },
      { status: 500 }
    )
  }
}
