import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const docs = await prisma.nodeType.findMany({
      orderBy: { lastActivityDate: "desc" },
    })

    const list = docs.map((d) => ({
      id: d.nodeTypeId,
      description: d.nodeDescription,
      lastActivityDate: d.lastActivityDate,
    }))

    return NextResponse.json(list)
  } catch (e) {
    console.error("GET /api/node-types", e)
    return NextResponse.json(
      { error: "Failed to fetch node types" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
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

    const count = await prisma.nodeType.count()
    const nodeTypeId = `NT-${String(count + 1).padStart(3, "0")}`

    const doc = await prisma.nodeType.create({
      data: {
        nodeDescription,
        nodeTypeId,
        lastActivityDate: new Date(),
      },
    })

    return NextResponse.json({
      id: doc.nodeTypeId,
      description: doc.nodeDescription,
      lastActivityDate: doc.lastActivityDate,
    })
  } catch (e) {
    console.error("POST /api/node-types", e)
    return NextResponse.json(
      { error: "Failed to save node type" },
      { status: 500 }
    )
  }
}
