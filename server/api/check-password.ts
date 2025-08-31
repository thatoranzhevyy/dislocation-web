export default defineEventHandler(async (event) => {
  const {code} = await readBody(event)
  return {success: code === '031997'}
})
