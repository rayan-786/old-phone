import { NextResponse } from "next/server"
import { getModelsForBrand, phoneModels } from "@/lib/catalog"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const brandId = searchParams.get("brand")
  const query = searchParams.get("q")

  let models = phoneModels

  if (brandId) {
    models = getModelsForBrand(brandId)
  }

  if (query) {
    const q = query.toLowerCase()
    models = models.filter((m) => m.name.toLowerCase().includes(q))
  }

  return NextResponse.json({
    success: true,
    brandId: brandId || "all",
    count: models.length,
    data: models,
  })
}
