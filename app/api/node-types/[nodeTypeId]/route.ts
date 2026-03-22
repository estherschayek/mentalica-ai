import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ nodeTypeId: string }> }
) {
  try {
    const { nodeTypeId } = await params
    const body = await request.json()
    const nodeDescription =
      typeof body.nodeDescription === "string"
        ? body.nodeDescription
        : String(body.description ?? "")

    if (!nodeDescription) {
      return NextResponse.json(
        { error: "nodeDescription (or description) is required" },
        { status: 400 }
      )
    }

    const doc = await prisma.nodeType.update({
      where: { nodeTypeId },
      data: {
        nodeDescription,
        lastActivityDate: new Date(),
      },
    })

    return NextResponse.json({
      id: doc.nodeTypeId,
      description: doc.nodeDescription,
      lastActivityDate: doc.lastActivityDate,
    })
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return NextResponse.json(
        { error: "Node type not found" },
        { status: 404 }
      )
    }
    console.error("PUT /api/node-types/[nodeTypeId]", e)
    return NextResponse.json(
      { error: "Failed to update node type" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ nodeTypeId: string }> }
) {
  try {
    const { nodeTypeId } = await params

    await prisma.nodeType.delete({
      where: { nodeTypeId },
    })

    return NextResponse.json({ success: true })
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return NextResponse.json(
        { error: "Node type not found" },
        { status: 404 }
      )
    }
    console.error("DELETE /api/node-types/[nodeTypeId]", e)
    return NextResponse.json(
      { error: "Failed to delete node type" },
      { status: 500 }
    )
  }
}
