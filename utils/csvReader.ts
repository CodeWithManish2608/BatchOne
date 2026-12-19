import fs from 'fs'
import { parse } from 'csv-parse/sync'

export interface FormData {
    firstName: string,
    lastName: string,
    email: string,
    password: string,
    feedback: string
}

export function readCSV(filepath: string): FormData[] {
    const fileContent = fs.readFileSync(filepath, 'utf-8')

    return parse(fileContent, {
        columns: true,
        trim: true,
        skip_empty_lines: true,
    }) as FormData[]
}