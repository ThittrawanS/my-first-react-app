// รูปบางใบตัวแบบไม่อยู่ตรงกลาง ถ้าครอปกลางภาพจะเหลือแค่พื้นหลัง
const imagePositions = {
  "e0haxst38li4g8i0vpsr.jpg": "center bottom",
  "koydfh6jpmzhtxvwein3.jpg": "center 28%",
}

export function getPostImagePosition(imageUrl = "") {
  const fileName = imageUrl.split("/").pop()
  return imagePositions[fileName] || "center"
}
