import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import type { TextGroupRulesModel } from "@/lib/generated/prisma/models/TextGroupRules"

const MAX_CONTENT_LENGTH = 1000

export async function GET() {
  try {
    const docs = await prisma.textGroupRules.findMany({
      orderBy: { textNumber: "asc" },
    })

    const list = docs.map((d: TextGroupRulesModel) => ({
      textNumber: d.textNumber,
      description: d.description ?? "",
      content: d.content ?? "",
    }))

    return NextResponse.json(list)
  } catch (e) {
    console.error("GET /api/text-items/group-rules", e)
    return NextResponse.json(
      { error: "Failed to fetch group rules texts" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const textNumber =
      typeof body.textNumber === "number"
        ? body.textNumber
        : Number(body.textNumber)
    const description =
      typeof body.description === "string"
        ? body.description
        : String(body.description ?? "")
    let content =
      typeof body.content === "string"
        ? body.content
        : String(body.content ?? "")

    if (Number.isNaN(textNumber) || textNumber < 1) {
      return NextResponse.json(
        { error: "textNumber (1-based) is required" },
        { status: 400 }
      )
    }
    if (content.length > MAX_CONTENT_LENGTH) {
      content = content.slice(0, MAX_CONTENT_LENGTH)
    }

    const doc = await prisma.textGroupRules.upsert({
      where: { textNumber },
      create: { textNumber, description, content },
      update: { description, content },
    })

    return NextResponse.json({
      textNumber: doc.textNumber,
      description: doc.description ?? "",
      content: doc.content ?? "",
    })
  } catch (e) {
    console.error("POST /api/text-items/group-rules", e)
    return NextResponse.json(
      { error: "Failed to save group rules text" },
      { status: 500 }
    )
  }
}
