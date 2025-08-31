// composables/useExcel.ts
import * as XLSX from 'xlsx'

export const useExcel = () => {
    const parseExcelFile = async (file: File): Promise<any[]> => {
        const data = await file.arrayBuffer()
        const workbook = XLSX.read(data, {type: 'array', cellDates: true})
        const sheetName = workbook.SheetNames[0]
        const worksheet = workbook.Sheets[sheetName]
        const jsonData = XLSX.utils.sheet_to_json(worksheet)
        return jsonData
    }

  const exportToExcel = (data: any[], fileName: string = 'data.xlsx') => {
    const worksheet = XLSX.utils.json_to_sheet(data)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1')
    XLSX.writeFile(workbook, fileName)
  }

  return { parseExcelFile, exportToExcel }
}
