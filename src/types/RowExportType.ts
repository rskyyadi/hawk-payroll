import ExcelJS from 'exceljs';

 export interface cellValuePdf {
    text: string | number,
    style?: {
        fontSize?: number,
        fontWeight?: "normal" | "bold",
        fontFamily?: "Roboto" | "sans-serif" | "FontAwesome",
        textAlign?: "left" | "center" | "right",
        alignment?: "left" | "center" | "right",
        color?: string,
        flex?: number
    }
}

 export interface cellValueExcel {
    text: string | number,
    style?: {
        font?: Partial<ExcelJS.Font>,
        alignment?: Partial<ExcelJS.Alignment>
        numFmt?: "#,##0.00" | "#,##0"
    }
}

export interface RowExportTypePdf {
    [key: string]: string | number | cellValuePdf;
}

export interface RowExportTypeExcel {
    [key: string]: string | number | cellValueExcel;
}






