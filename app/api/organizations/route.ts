import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const docs = await prisma.organization.findMany({
      orderBy: { lastActivityDate: "desc" },
    })

    const list = docs.map((d) => ({
      id: d.orgId,
      description: d.organizationDescription,
      numberOfUsers: d.noOfUsers,
      lastActivityDate: d.lastActivityDate,
    }))

    return NextResponse.json(list)
  } catch (e) {
    console.error("GET /api/organizations", e)
    return NextResponse.json(
      { error: "Failed to fetch organizations" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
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

    const count = await prisma.organization.count()
    const orgId = `ORG-${String(count + 1).padStart(3, "0")}`

    const doc = await prisma.organization.create({
      data: {
        organizationDescription,
        noOfUsers,
        orgId,
        lastActivityDate: new Date(),
      },
    })

    return NextResponse.json({
      id: doc.orgId,
      description: doc.organizationDescription,
      numberOfUsers: doc.noOfUsers,
      lastActivityDate: doc.lastActivityDate,
    })
  } catch (e) {
    console.error("POST /api/organizations", e)
    return NextResponse.json(
      { error: "Failed to save organization" },
      { status: 500 }
    )
  }
}
