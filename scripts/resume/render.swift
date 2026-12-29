import AppKit
import PDFKit

struct Item:Decodable {
    let name,role,date,url:String
    let points:[String]
}
struct Section:Decodable {
    let title:String
    let items:[Item]?
    let lines:[String]?
}
struct Resume:Decodable {
    let location:String
    let sections:[Section]
    let contact:[[String]]
}
let resume = try JSONDecoder().decode(Resume.self,from: FileHandle.standardInput.readDataToEndOfFile())
let data = NSMutableData()
var page = CGRect(x:0,y:0,width:595,height:842)
let context = CGContext(consumer:CGDataConsumer(data:data)!,mediaBox:&page,[kCGPDFContextTitle:"Ivan Tran – Full-Stack Software Engineer",kCGPDFContextAuthor:"Ivan Tran"] as CFDictionary)!
context.beginPDFPage(nil)
context.setFillColor(NSColor.white.cgColor)
context.fill(page)
NSGraphicsContext.current = NSGraphicsContext(cgContext:context,flipped:false)
let ink = NSColor(red:0.07,green:0.11,blue:0.19,alpha:1)
let blue = NSColor(red:0.10,green:0.25,blue:0.72,alpha:1)
let muted = NSColor(red:0.24,green:0.30,blue:0.39,alpha:1)
let margin:CGFloat = 37, right:CGFloat = 558
var y:CGFloat = 36
func face(_ size:CGFloat,_ bold:Bool)->NSFont {
    NSFont(name:bold ? "HelveticaNeue-Bold":"HelveticaNeue",size:size)!
}
func width(_ text:String,_ size:CGFloat,_ bold:Bool=false)->CGFloat {
    (text as NSString).size(withAttributes:[.ligature:0,.font:face(size,bold)]).width
}
@discardableResult
func draw(_ text:String,_ x:CGFloat,_ size:CGFloat,_ bold:Bool=false,_ colour:NSColor=ink,_ link:String?=nil)->CGFloat {
    let end = x+width(text,size,bold)
    precondition(end<=right+0.5,"Line too wide: "+text)
    let point = CGPoint(x:x,y:page.height-y-size*1.24)
    (text as NSString).draw(at:point,withAttributes:[.ligature:0,.font:face(size,bold),.foregroundColor:colour])
    if let link {
        context.setURL(URL(string:link)! as CFURL,for:CGRect(origin:point,size:CGSize(width:end-x,height:size*1.35)))
    }
    return end
}
func point(_ text:String){
    let x = margin+13
    context.setFillColor(blue.cgColor)
    context.fillEllipse(in:CGRect(x:margin+1,y:page.height-y-8,width:3.5,height:3.5))
    var line = ""
    for word in text.split(separator:" ") {
        let next = line.isEmpty ? String(word):line+" "+word
        if width(next,10.9)>right-x {
            draw(line,x,10.9)
            y+=15.5
            line = String(word)
        } else {line = next}
    }
    draw(line,x,10.9)
    y+=20
}
let nameEnd = draw("Ivan Tran",margin,28,true)
y+=11
draw("Full-Stack Software Engineer",nameEnd+18,14,true,blue)
y+=30
let email = resume.contact[0]
let cityEnd = draw(resume.location+"  |",margin,10.5,false,muted)
draw(email[0],cityEnd+6,10.5,true,blue,email[1])
y+=17
var x = margin
for pair in resume.contact.dropFirst() {
    x = draw(pair[0],x,10.5,false,blue,pair[1])+16
}
y+=19
for section in resume.sections {
    y+=14
    let end = draw(section.title.uppercased(),margin,10.4,true,blue)
    context.setFillColor(NSColor(white:0.83,alpha:1).cgColor)
    context.fill(CGRect(x:end+12,y:page.height-y-7,width:right-end-12,height:0.7))
    y+=20
    for item in section.items ?? [] {
        // Keep the dates in the same text run as the role for PDF readers.
        let end = draw(item.name,margin,11.2,true,ink,item.url)
        draw("·  "+item.role+"  |  "+item.date,end+6,10.8,true)
        y+=20
        for text in item.points { point(text) }
        y+=4
    }
    for line in section.lines ?? [] {
        draw(line,margin,10.8)
        y+=17
    }
}
context.endPDFPage()
context.closePDF()
print("End position:",y)
precondition(y<825,"Content exceeds printable area")
let doc = PDFDocument(data:data as Data)!
let items = resume.sections.flatMap { $0.items ?? [] }
let targets = resume.contact.map { $0[1] } + items.map { $0.url }
precondition(doc.pageCount == 1)
let urls = doc.page(at:0)!.annotations.compactMap { $0.url?.absoluteString }
precondition(urls.sorted() == targets.sorted(), "Unexpected PDF links")

// Fail before replacing the public PDF if the extracted text scrambles the fields.
let extracted = (doc.string ?? "").split(whereSeparator: { $0.isWhitespace }).joined(separator:" ")
var remaining = extracted[...]
func expect(_ phrase:String) {
    guard let range = remaining.range(of:phrase) else {
        fatalError("Missing or out of order in PDF text: "+phrase)
    }
    remaining = remaining[range.upperBound...]
}
expect("Ivan Tran")
expect(resume.location)
for contact in resume.contact { expect(contact[0]) }
for section in resume.sections {
    expect(section.title.uppercased())
    for item in section.items ?? [] {
        expect(item.name+" · "+item.role+" | "+item.date)
        for text in item.points { expect(text) }
    }
    for line in section.lines ?? [] { expect(line) }
}
print("Verified single page, PDF links and text extraction order.")
try (data as Data).write(to:URL(fileURLWithPath:"public/Ivan-Tran-Resume.pdf"),options:.atomic)
