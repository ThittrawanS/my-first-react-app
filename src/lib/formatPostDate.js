// แปลงวันที่จาก API เช่น 2024-08-21T00:00:00.000Z เป็น 21 August 2024
export function formatPostDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
}
