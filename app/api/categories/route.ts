import { NextResponse } from "next/server"
import { getCategories, getCategoryById } from "@/lib/catalog"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")

  if (id) {
    const category = getCategoryById(id)
    return NextResponse.json({ success: true, data: category })
  }

  const categories = getCategories()
  return NextResponse.json({ success: true, count: categories.length, data: categories })
}
