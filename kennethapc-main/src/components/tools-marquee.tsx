import { siAnthropic, siAsana, siAirtable, siCalendly, siClaude, siElevenlabs, siGmail, siGooglesheets, siMake, siN8n, siNotion, siOpenrouter, siTrello, siXero, siZapier } from "simple-icons";
import canva from "@/assets/logos/canva.svg";
import excel from "@/assets/logos/file-type-excel.svg";
import outlook from "@/assets/logos/file-type-outlook.svg";
import word from "@/assets/logos/file-type-word.svg";
import teams from "@/assets/logos/microsoft-teams.svg";
import slack from "@/assets/logos/slack.svg";
import clickup from "@/assets/logos/clickup.svg";
import gdrive from "@/assets/logos/google-drive.svg";
import gemini from "@/assets/logos/gemini.svg";
import vapi from "@/assets/logos/vapi.svg";
import ghl from "@/assets/logos/gohighlevel.svg";
import apollo from "@/assets/logos/apollo_official_icon.png.asset.json";

const openaiPath = "M22.282 9.821a6 6 0 0 0-.516-4.91a6.05 6.05 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a6 6 0 0 0-3.998 2.9a6.05 6.05 0 0 0 .743 7.097a5.98 5.98 0 0 0 .51 4.911a6.05 6.05 0 0 0 6.515 2.9A6 6 0 0 0 13.26 24a6.06 6.06 0 0 0 5.772-4.206a6 6 0 0 0 3.997-2.9a6.06 6.06 0 0 0-.747-7.073M13.26 22.43a4.48 4.48 0 0 1-2.876-1.04l.141-.081l4.779-2.758a.8.8 0 0 0 .392-.681v-6.737l2.02 1.168a.07.07 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494M3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085l4.783 2.759a.77.77 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646M2.34 7.896a4.5 4.5 0 0 1 2.366-1.973V11.6a.77.77 0 0 0 .388.677l5.815 3.354l-2.02 1.168a.08.08 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.08.08 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667m2.01-3.023l-.141-.085l-4.774-2.782a.78.78 0 0 0-.785 0L9.409 9.23V6.897a.07.07 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.8.8 0 0 0-.393.681zm1.097-2.365l2.602-1.5l2.607 1.5v2.999l-2.597 1.5l-2.607-1.5Z";

type Tool = { name: string; path: string; hex: string } | { name: string; img: string };

const tools: Tool[] = [
  { name: "Canva", img: canva },
  { name: "GoHighLevel", img: ghl },
  { name: "n8n", path: siN8n.path, hex: "EA4B71" },
  { name: "Make", path: siMake.path, hex: siMake.hex },
  { name: "Zapier", path: siZapier.path, hex: siZapier.hex },
  { name: "Google Drive", img: gdrive },
  { name: "Gmail", path: siGmail.path, hex: siGmail.hex },
  { name: "Excel", img: excel },
  { name: "Outlook", img: outlook },
  { name: "Microsoft Word", img: word },
  { name: "Microsoft Teams", img: teams },
  { name: "Notion", path: siNotion.path, hex: siNotion.hex },
  { name: "Asana", path: siAsana.path, hex: siAsana.hex },
  { name: "Slack", img: slack },
  { name: "Calendly", path: siCalendly.path, hex: siCalendly.hex },
  { name: "Vapi", img: vapi },
  { name: "Xero", path: siXero.path, hex: siXero.hex },
  { name: "Apollo", img: apollo.url },
  { name: "ClickUp", img: clickup },
  { name: "Trello", path: siTrello.path, hex: siTrello.hex },
  { name: "Gemini", img: gemini },
  { name: "Claude", path: siClaude.path, hex: siClaude.hex },
  { name: "OpenAI", path: openaiPath, hex: "000000" },
  { name: "Anthropic", path: siAnthropic.path, hex: siAnthropic.hex },
  { name: "OpenRouter", path: siOpenrouter.path, hex: siOpenrouter.hex },
  { name: "ElevenLabs", path: siElevenlabs.path, hex: siElevenlabs.hex },
  { name: "Airtable", path: siAirtable.path, hex: siAirtable.hex },
  { name: "Google Sheets", path: siGooglesheets.path, hex: siGooglesheets.hex },
];

// Near-black brand marks use the theme foreground so they stay visible on the dark page.
const isDark = (hex: string) => parseInt(hex.slice(0, 2), 16) + parseInt(hex.slice(2, 4), 16) + parseInt(hex.slice(4, 6), 16) < 120;

function ToolIcon({ tool }: { tool: Tool }) {
  if ("path" in tool) {
    return <svg viewBox="0 0 24 24" fill={isDark(tool.hex) ? "currentColor" : `#${tool.hex}`} className="h-5 w-5 shrink-0 text-foreground" aria-hidden="true"><path d={tool.path} /></svg>;
  }
  return <img src={tool.img} alt="" className="h-5 w-5 shrink-0 rounded-sm object-contain" loading="lazy" />;
}

export function ToolsMarquee() {
  const rows = [tools.filter((_, i) => i % 2 === 0), tools.filter((_, i) => i % 2 === 1)];
  return (
    <div className="tools-band relative overflow-hidden border-y border-border py-6" aria-label="Tools I use">
      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className={`marquee flex w-max ${rowIndex ? "marquee-rev mt-4" : ""}`}>
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 gap-4 pr-4" aria-hidden={copy === 1 ? true : undefined}>
              {row.map((tool) => <span key={tool.name} className="tool-chip"><ToolIcon tool={tool} />{tool.name}</span>)}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
