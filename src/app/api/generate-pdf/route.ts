import { NextRequest, NextResponse } from "next/server";
import puppeteer from "puppeteer";
import { CanvasData } from "@/types/canvas";

// We need to construct the HTML manually or use a template engine since we can't easily import React components into Puppeteer context without a build step or external service.
// However, since we are in a Next.js app, we can render the component to a string if we want, but simple HTML string construction might be easier and faster for this specific layout.
// OR, we can navigate to a page in our app that renders the preview. But that requires the app to be running and accessible by Puppeteer (which might be tricky in some environments, but okay locally).
// A robust way is to construct the HTML string with the data embedded.

function generateHtml(data: CanvasData) {
    // We'll use Tailwind classes via CDN for simplicity in the PDF generation, 
    // or just inline styles to be safe and self-contained. Inline styles are often more reliable for PDFs.
    // Let's use a simple flexbox layout with inline styles mirroring the React component.

    const borderBlack = "2px solid black";
    const cellStyle = "padding: 8px; display: flex; flex-direction: column;";
    const titleStyle = "font-weight: bold; font-size: 14px; margin-bottom: 8px;";
    const contentStyle = "white-space: pre-wrap; flex: 1; font-size: 12px;";

    return `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          @page { size: A4 landscape; margin: 0; }
          body { margin: 0; font-family: sans-serif; -webkit-print-color-adjust: exact; }
          .container { width: 1123px; height: 794px; padding: 32px; box-sizing: border-box; display: flex; flex-direction: column; }
          .header { margin-bottom: 16px; }
          .canvas { flex: 1; border: ${borderBlack}; display: flex; flex-direction: column; }
          .top-section { flex: 1; display: flex; border-bottom: ${borderBlack}; }
          .bottom-section { height: 25%; display: flex; }
          .col-20 { width: 20%; border-right: ${borderBlack}; display: flex; flex-direction: column; }
          .col-20:last-child { border-right: none; }
          .col-50 { width: 50%; border-right: ${borderBlack}; display: flex; flex-direction: column; }
          .col-50:last-child { border-right: none; }
          .split-col { display: flex; flex-direction: column; height: 100%; }
          .half-row { height: 50%; display: flex; flex-direction: column; }
          .border-bottom { border-bottom: ${borderBlack}; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0; font-size: 24px;">Business Model Canvas</h1>
            <p style="margin: 0; color: #666;">Designed for: Business Model Generation</p>
          </div>
          
          <div class="canvas">
            <div class="top-section">
              <div class="col-20" style="${cellStyle}">
                <div style="${titleStyle}">Key Partners</div>
                <div style="${contentStyle}">${data.key_partners}</div>
              </div>
              
              <div class="col-20 split-col">
                <div class="half-row border-bottom" style="${cellStyle}">
                  <div style="${titleStyle}">Key Activities</div>
                  <div style="${contentStyle}">${data.key_activities}</div>
                </div>
                <div class="half-row" style="${cellStyle}">
                  <div style="${titleStyle}">Key Resources</div>
                  <div style="${contentStyle}">${data.key_resources}</div>
                </div>
              </div>
              
              <div class="col-20" style="${cellStyle}">
                <div style="${titleStyle}">Value Propositions</div>
                <div style="${contentStyle}">${data.value_propositions}</div>
              </div>
              
              <div class="col-20 split-col">
                <div class="half-row border-bottom" style="${cellStyle}">
                  <div style="${titleStyle}">Customer Relationships</div>
                  <div style="${contentStyle}">${data.customer_relationships}</div>
                </div>
                <div class="half-row" style="${cellStyle}">
                  <div style="${titleStyle}">Channels</div>
                  <div style="${contentStyle}">${data.channels}</div>
                </div>
              </div>
              
              <div class="col-20" style="${cellStyle}">
                <div style="${titleStyle}">Customer Segments</div>
                <div style="${contentStyle}">${data.customer_segments}</div>
              </div>
            </div>
            
            <div class="bottom-section">
              <div class="col-50" style="${cellStyle}">
                <div style="${titleStyle}">Cost Structure</div>
                <div style="${contentStyle}">${data.cost_structure}</div>
              </div>
              <div class="col-50" style="${cellStyle}">
                <div style="${titleStyle}">Revenue Streams</div>
                <div style="${contentStyle}">${data.revenue_streams}</div>
              </div>
            </div>
          </div>
        </div>
      </body>
    </html>
  `;
}

export async function POST(req: NextRequest) {
    try {
        const data: CanvasData = await req.json();
        const html = generateHtml(data);

        const browser = await puppeteer.launch({
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox'],
        });
        const page = await browser.newPage();

        // Set viewport to A4 landscape size (approximate pixels at 96 DPI)
        await page.setViewport({ width: 1123, height: 794 });
        await page.setContent(html, { waitUntil: 'networkidle0' });

        const pdf = await page.pdf({
            format: 'A4',
            landscape: true,
            printBackground: true,
            margin: { top: 0, right: 0, bottom: 0, left: 0 },
        });

        await browser.close();

        return new NextResponse(pdf, {
            headers: {
                "Content-Type": "application/pdf",
                "Content-Disposition": 'attachment; filename="business-model-canvas.pdf"',
            },
        });
    } catch (error) {
        console.error("PDF Generation Error:", error);
        return NextResponse.json(
            { error: "Failed to generate PDF" },
            { status: 500 }
        );
    }
}
