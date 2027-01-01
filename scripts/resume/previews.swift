import PDFKit
import AppKit

// Store line rectangles in PDF coordinates, measured from the top left.
struct Line: Encodable {
    let text: String
    let x, y, width, height: Double
}
struct Layer: Encodable {
    let width, height: Double
    let lines: [Line]
}

func textLayer(_ page: PDFPage, _ size: CGRect) -> Layer {
    let selections = page.selection(for: size)?.selectionsByLine() ?? []
    let lines = selections.compactMap { selection -> Line? in
        let box = selection.bounds(for: page)
        let value = (selection.string ?? "").replacingOccurrences(of: "\u{FFFC}", with: "")
        guard !value.isEmpty, !box.isEmpty else { return nil }
        return Line(text: value, x: box.minX - size.minX, y: size.maxY - box.maxY,
                    width: box.width, height: box.height)
    }
    return Layer(width: size.width, height: size.height, lines: lines)
}

let root = URL(fileURLWithPath: "public", isDirectory: true)
let files = FileManager.default.enumerator(at: root, includingPropertiesForKeys: nil)!
let selected = Set(CommandLine.arguments.dropFirst().filter { !$0.hasPrefix("--") })
for case let file as URL in files where file.pathExtension.lowercased() == "pdf" {
    guard selected.isEmpty || selected.contains(file.lastPathComponent) else { continue }
    let document = PDFDocument(url: file)!
    let base = file.deletingPathExtension()
    var layers: [Layer] = []
    for index in 0..<document.pageCount {
        let page = document.page(at: index)!
        let bounds = page.bounds(for: .mediaBox)
        layers.append(textLayer(page, bounds))
        if CommandLine.arguments.contains("--text-only") { continue }
        let size = CGSize(width: 1500, height: round(1500 * bounds.height / bounds.width))
        let image = page.thumbnail(of: size, for: .mediaBox)
        let bitmap = NSBitmapImageRep(data: image.tiffRepresentation!)!
        let suffix = index == 0 ? "" : "-\(index + 1)"
        let output = base.deletingLastPathComponent().appendingPathComponent(base.lastPathComponent + suffix + ".png")
        try bitmap.representation(using: .png, properties: [:])!.write(to: output)
    }
    let encoder = JSONEncoder()
    encoder.outputFormatting = [.sortedKeys, .prettyPrinted]
    try encoder.encode(layers).write(to: base.appendingPathExtension("json"))
}
