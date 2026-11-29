"""Build the two printable forms from the same versioned text as the website.
Run node --import tsx to export shared/treatmentConsent.ts to tmp/pdfs/consent-content.json first.
"""
from pathlib import Path
import json, shutil
from html import escape
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle, KeepTogether
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.graphics.shapes import Drawing, Rect
from pypdf import PdfReader

root = Path(__file__).resolve().parent.parent
content = json.loads((root/'tmp/pdfs/consent-content.json').read_text())
out = root/'output/pdf'
out.mkdir(parents=True, exist_ok=True)
(root/'public/forms').mkdir(parents=True, exist_ok=True)
gold, ink, pale = HexColor('#806035'), HexColor('#493A2D'), HexColor('#FAF7F1')
styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name='BodyForm',fontName='Helvetica',fontSize=10,leading=14,textColor=ink,spaceAfter=10))
styles.add(ParagraphStyle(name='SectionForm',fontName='Helvetica-Bold',fontSize=11,leading=14,textColor=gold,spaceBefore=6,spaceAfter=7))
styles.add(ParagraphStyle(name='SmallForm',fontName='Helvetica',fontSize=8,leading=11,textColor=ink,spaceAfter=6))
styles.add(ParagraphStyle(name='CheckForm',fontName='Helvetica',fontSize=9.5,leading=13,textColor=ink,spaceAfter=0))

def para(s,style='BodyForm'):
    return Paragraph(escape(s),styles[style])
def header(canvas,doc):
    canvas.saveState()
    w,h=A4
    canvas.setFillColor(pale);canvas.rect(0,h-98,w,98,fill=1,stroke=0)
    canvas.setFillColor(gold);canvas.setFont('Times-Italic',23);canvas.drawString(44,h-36,'Elysian Beauty Spa')
    canvas.setFont('Helvetica-Bold',12);canvas.drawString(44,h-57,current['title'])
    canvas.setFont('Helvetica',9);canvas.drawString(44,h-76,'Treatment information and consent | Complete with your therapist')
    canvas.setStrokeColor(gold);canvas.setLineWidth(.5);canvas.line(44,39,w-44,39)
    canvas.setFillColor(ink);canvas.setFont('Helvetica',7.5)
    canvas.drawString(44,26,'Private clinical record | 07707 328060 | elainecll@hotmail.com')
    canvas.drawRightString(w-44,26,f"Version {content['version']} | {doc.page}/2")
    canvas.restoreState()
def fields(rows):
    data=[]
    for label,height in rows:
        data.append([para(label,'SmallForm')])
    table=Table(data,colWidths=[A4[0]-88],rowHeights=[h for _,h in rows])
    table.setStyle(TableStyle([('VALIGN',(0,0),(-1,-1),'TOP'),('TOPPADDING',(0,0),(-1,-1),5),('LEFTPADDING',(0,0),(-1,-1),8),('LINEBELOW',(0,0),(-1,-1),.5,HexColor('#D6C3A3')),('BOX',(0,0),(-1,-1),.5,HexColor('#D6C3A3'))]))
    return table

def check(text):
    square=Drawing(11,12)
    square.add(Rect(0,1,10,10,strokeColor=gold,strokeWidth=.65,fillColor=None))
    table=Table([[square,para(text,'CheckForm')]],colWidths=[18,A4[0]-106])
    table.setStyle(TableStyle([('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(0,0),0),('LEFTPADDING',(1,0),(1,0),8),('TOPPADDING',(0,0),(-1,-1),4),('BOTTOMPADDING',(0,0),(-1,-1),5)]))
    return table

for current in content['docs']:
    path=out/Path(current['pdf']).name
    story=[para('1. Read before making your decision','SectionForm')]
    for title,key in [('About your treatment','overview'),('Expected effects','effects'),('Possible risks','risks'),('Health information to discuss','disclosures'),('Aftercare and concerns','aftercare')]:
        story.extend([para(title,'SectionForm'),para(current[key])])
    story += [para('Your choice','SectionForm'),para('You may choose another suitable option or no treatment, ask questions and withdraw consent before treatment or ask your therapist to stop. Signing this form does not replace an individual consultation or remove your legal rights.'),para('Information sources','SectionForm')]
    for source in current['sources']:
        story.append(Paragraph('<link href="'+escape(source['url'],quote=True)+'" color="#806035">'+escape(source['title'])+'</link>',styles['SmallForm']))
    story += [para('Prepared 29 November 2026. Your therapist must check this form against the current manufacturer instructions, their training and insurance requirements, and explain your individual plan. This is an Elysian form, not a manufacturer-issued consent form.','SmallForm'),PageBreak(),para('2. Individual treatment plan and consent','SectionForm'),para('Complete after your consultation and before treatment. Use a separate form for each guest and each visit. Keep the signed form securely with the private health consultation.','SmallForm')]
    story += [fields([('Customer full name / booking reference',38),('Treatment date / time / therapist name',35),('Treatment area',35),('Exact device / peel name, strength or settings',44),('Products and anaesthetic, if used (or none)',40),('Individual risks, alternatives, recovery, health changes and written aftercare discussed',64)]),Spacer(1,10),para('Customer declarations - please tick each box yourself','SectionForm')]
    for _,text in content['declarations']:
        story += [check(text),Spacer(1,5)]
    story += [Spacer(1,5),fields([('Customer signature / date / time',40),('Therapist signature / date / time - I explained the plan and witnessed consent',40)]),Spacer(1,9),para('Privacy. Elysian uses this form to document your treatment decision and provide care. It is kept privately with your consultation record, separately from payment receipts and public reviews. Ask Elaine about access, correction and retention. Declining treatment or photographs does not authorise any marketing use.','SmallForm')]
    SimpleDocTemplate(str(path),pagesize=A4,rightMargin=44,leftMargin=44,topMargin=113,bottomMargin=49).build(story,onFirstPage=header,onLaterPages=header)
    reader=PdfReader(path)
    assert len(reader.pages)==2,(path,len(reader.pages))
    text='\n'.join(p.extract_text() for p in reader.pages)
    assert current['title'] in text and 'Customer signature' in text and 'Therapist signature' in text
    shutil.copy2(path,root/'public/forms'/path.name)
    print(path, len(reader.pages),'pages')
