import { NextResponse } from "next/server"
import { getCategoryById, phoneBrands } from "@/lib/catalog"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const categoryId = searchParams.get("category") || "smartphones"

  const category = getCategoryById(categoryId)
  const brands = category.popularBrands || phoneBrands

  return NextResponse.json({
    success: true,
    categoryId,
    count: brands.length,
    data: brands,
  })
}
