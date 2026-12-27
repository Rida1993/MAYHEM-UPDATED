const galleryThumbnails = new Map([
  ["/wukong/Wukong-Hero-3.png", "/wukong/Wukong-Gallery-01.png"],
  ["/mha/MHA-Hero.png", "/mha/MHA-Gallery-01.png"],
  ["/csm/ChainsawMan-Hero.png", "/csm/Gallery 01.png"],
])

export function productImage(thumbnail: string) {
  return galleryThumbnails.get(thumbnail) || thumbnail || "/placeholder.png"
}
