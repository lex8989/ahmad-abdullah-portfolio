"""Regenerate the public PDFs and social images. Uses no source CV files."""
import io
import re
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont
from pypdf import PdfReader, PdfWriter
from pypdf.generic import NameObject, TextStringObject
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'public'
NAVY = '#14213b'
BLUE = '#244bc9'
MUTED = '#4a5870'
FONT_DIR = Path('/usr/share/fonts/truetype/dejavu')

CV = {
    'en': (
        'Cybersecurity, IT support & infrastructure', 'Germany',
        'I study cybersecurity at FOM and work in Tier 2 and Tier 3 support, vulnerability management, and security awareness at Rhenus Logistics.',
        [
            ('Experience', [
                ('Cybersecurity trainee · Rhenus Logistics | Aug 2026–present', 'I assess CVEs with SecurityScorecard and passive OSINT, run awareness activities, and resolve escalated support tickets. I test Active Directory security changes, work with Intune and MECM for endpoint patching, and have built high-availability clusters, storage, and a firewall.'),
                ('Video identification agent · WebID | Sep 2025–Jan 2026', 'I verified identities by video under GDPR requirements and identified indicators of document forgery and social engineering.'),
                ('IT intern · JENOPTIK GmbH | Jun–Aug 2024', 'I analyzed faults in electrical devices and programmed sensor-based embedded systems.'),
            ]),
            ('Education and certification', [
                ('Dual-study cybersecurity · FOM | Aug 2026–present', 'I combine my studies with work at Rhenus Logistics.'),
                ('Cyber Security & Privacy coursework | Sep 2025–Sep 2026', 'Two semesters at a university of applied sciences before transferring to FOM. No degree awarded.'),
                ('State-certified information technology assistant | 2022–2025', 'Berufskolleg. Qualification awarded with the Fachhochschulreife.'),
                ('C programming: threads and processes', 'University course certificate.'),
            ]),
            ('Technical skills and languages', [
                ('Security and systems', 'CVE analysis, SecurityScorecard, OSINT, phishing awareness, Active Directory, virtual machines, Intune, MECM, high availability, NAS/DAS, firewall configuration.'),
                ('Programming and web', 'C/C++, Java, PHP, JavaScript, SQL, HTML, and CSS.'),
                ('Languages', 'Arabic, English, German. Open to relocation.'),
            ]),
        ],
    ),
    'de': (
        'IT-Sicherheit, IT-Support und Infrastruktur', 'Deutschland',
        'Ich studiere Cyber Security an der FOM und arbeite bei Rhenus Logistics im 2nd- und 3rd-Level-Support, im Schwachstellenmanagement und in der IT-Sicherheits-Awareness.',
        [
            ('Berufserfahrung', [
                ('Dualer Student im Bereich IT-Sicherheit · Rhenus Logistics | seit Aug. 2026', 'Ich bewerte CVEs mit SecurityScorecard und passiver OSINT-Recherche, führe Awareness-Maßnahmen durch und löse eskalierte Supportfälle. Ich teste Sicherheitsänderungen in Active Directory, arbeite mit Intune und MECM und habe Hochverfügbarkeitscluster, Speicherlösungen und eine Firewall eingerichtet.'),
                ('Mitarbeiter in der Videoidentifizierung · WebID | Sept. 2025–Jan. 2026', 'Ich prüfte Identitäten per Video nach DSGVO-Vorgaben und erkannte Hinweise auf Dokumentenfälschungen und Social Engineering.'),
                ('IT-Praktikant · JENOPTIK GmbH | Juni–Aug. 2024', 'Ich analysierte Fehler an elektrischen Geräten und programmierte eingebettete Systeme mit Sensoren.'),
            ]),
            ('Ausbildung und Zertifikat', [
                ('Duales Studium Cyber Security · FOM | seit Aug. 2026', 'Studium in Verbindung mit der Tätigkeit bei Rhenus Logistics.'),
                ('Studium Cyber Security & Privacy | Sept. 2025–Sept. 2026', 'Zwei Semester an einer Hochschule für angewandte Wissenschaften vor dem Wechsel an die FOM. Kein Abschluss.'),
                ('Staatlich geprüfter informationstechnischer Assistent | 2022–2025', 'Berufskolleg. Abschluss mit Fachhochschulreife.'),
                ('C-Programmierung mit Threads und Prozessen', 'Hochschulzertifikat.'),
            ]),
            ('Technische Kenntnisse und Sprachen', [
                ('IT-Sicherheit und Systeme', 'CVE-Analyse, SecurityScorecard, OSINT, Phishing-Awareness, Active Directory, virtuelle Maschinen, Intune, MECM, Hochverfügbarkeit, NAS/DAS, Firewall-Konfiguration.'),
                ('Programmierung und Web', 'C/C++, Java, PHP, JavaScript, SQL, HTML und CSS.'),
                ('Sprachen', 'Arabisch, Englisch, Deutsch. Offen für einen Umzug.'),
            ]),
        ],
    ),
}

def paragraph(text, size=10, *, color=MUTED, bold=False, leading=None):
    return Paragraph(escape(text), ParagraphStyle(
        'Public', fontName='Helvetica-Bold' if bold else 'Helvetica',
        fontSize=size, leading=leading or size * 1.28, textColor=colors.HexColor(color),
        alignment=TA_LEFT,
    ))

def write_pdf(path, stories, lang):
    buffer = io.BytesIO()
    SimpleDocTemplate(buffer, pagesize=A4, topMargin=36, bottomMargin=34,
                      leftMargin=45, rightMargin=45).build(stories)
    reader = PdfReader(buffer)
    assert len(reader.pages) == 1, f'{path.name} should fit on one page'
    writer = PdfWriter()
    writer.add_page(reader.pages[0])
    writer.root_object[NameObject('/Lang')] = TextStringObject(lang)
    writer.metadata = None
    with path.open('wb') as output:
        writer.write(output)

def make_cv(lang):
    title, place, intro, sections = CV[lang]
    paragraphs = [
        paragraph('Ahmad Abdullah', 31, color=NAVY, bold=True),
        paragraph(title + ' · ' + place, 11, color=BLUE, bold=True),
        Spacer(1, 10), paragraph(intro), Spacer(1, 7),
    ]
    for section, rows in sections:
        paragraphs += [Spacer(1, 8), paragraph(section, 14, color=BLUE, bold=True), Spacer(1, 4)]
        for label, detail in rows:
            paragraphs += [paragraph(label, 10, color=NAVY, bold=True), paragraph(detail), Spacer(1, 5)]
    write_pdf(PUBLIC / 'cv' / f'ahmad-abdullah-{lang}.pdf', paragraphs, lang)

def make_checklist(lang):
    title = 'Tier 2 troubleshooting checklist' if lang == 'en' else 'Checkliste für den 2nd-Level-Support'
    source = (ROOT / 'src' / 'checklist.ts').read_text(encoding='utf-8')
    data = source.split(f'  {lang}: [', 1)[1].split('  ],', 1)[0]
    rows = re.findall(r"\['([^']+)', '([^']+)'\]", data)
    assert len(rows) == 8
    paragraphs = [paragraph(title, 24, color=NAVY, bold=True), paragraph('Ahmad Abdullah', 11, color=BLUE), Spacer(1, 18)]
    for index, (label, detail) in enumerate(rows, 1):
        paragraphs += [paragraph(f'{index}. {label}', 13, color=NAVY, bold=True), paragraph(detail, 11), Spacer(1, 12)]
    write_pdf(PUBLIC / 'cv' / f'tier-2-checklist-{lang}.pdf', paragraphs, lang)

def font(size, bold=False):
    return ImageFont.truetype(str(FONT_DIR / ('DejaVuSans-Bold.ttf' if bold else 'DejaVuSans.ttf')), size)

def make_images():
    icon = Image.new('RGBA', (64, 64))
    draw = ImageDraw.Draw(icon)
    draw.rounded_rectangle((0, 0, 63, 63), 13, fill=NAVY)
    draw.text((32, 31), 'AA', font=font(23, True), fill='white', anchor='mm')
    icon.save(PUBLIC / 'mark.png', optimize=True)
    for lang in CV:
        image = Image.new('RGB', (1200, 630), '#f9fafc')
        draw = ImageDraw.Draw(image)
        for radius in (90, 150, 210, 270, 330):
            draw.ellipse((1010-radius, 310-radius, 1010+radius, 310+radius), outline='#c7d4ff', width=3)
        draw.rounded_rectangle((77, 89, 145, 157), 14, fill=NAVY)
        draw.text((111, 121), 'AA', font=font(24, True), fill='white', anchor='mm')
        draw.text((77, 207), 'Ahmad Abdullah', font=font(76, True), fill=NAVY)
        draw.text((82, 326), CV[lang][0], font=font(32), fill=BLUE)
        draw.text((83, 408), CV[lang][1], font=font(25), fill=MUTED)
        image.save(PUBLIC / f'{lang}-share.png', optimize=True)

if __name__ == '__main__':
    (PUBLIC / 'cv').mkdir(parents=True, exist_ok=True)
    for locale in CV:
        make_cv(locale)
        make_checklist(locale)
    make_images()
