import PDFKit
import AppKit

for name in ["Ivan-Tran-Resume", "Mercor-2026"] {
    let base = URL(fileURLWithPath: "public/" + name)
    let document = PDFDocument(url: base.appendingPathExtension("pdf"))!
    precondition(document.pageCount == 1, "Update the viewer for multi-page PDFs")
    let page = document.page(at: 0)!
    let bounds = page.bounds(for: .mediaBox)
    let size = CGSize(width: 1500, height: round(1500 * bounds.height / bounds.width))
    let image = page.thumbnail(of: size, for: .mediaBox)
    let bitmap = NSBitmapImageRep(data: image.tiffRepresentation!)!
    try bitmap.representation(using: .png, properties: [:])!.write(to: base.appendingPathExtension("png"))
}
