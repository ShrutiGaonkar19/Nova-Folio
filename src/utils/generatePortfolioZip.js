import JSZip from "jszip";
import { saveAs } from "file-saver";

export async function generatePortfolioZip(portfolioData) {
  const zip = new JSZip();
  const folder = zip.folder("student-portfolio");

  const {
    fullName,
    major,
    college,
    graduationYear,
    skills,
    projects,
    achievements,
    email,
    linkedin,
    github,
  } = portfolioData;

  // ---------- HTML ----------
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${fullName || "My Portfolio"}</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header>
    <h1>${fullName || "Your Name"}</h1>
    <p>${major || ""}</p>
    <p>${college || ""} ${graduationYear ? `• Class of ${graduationYear}` : ""}</p>
  </header>

  <section>
    <h2>Skills</h2>
    <p>${skills || "—"}</p>
  </section>

  <section>
    <h2>Projects</h2>
    <pre>${projects || "—"}</pre>
  </section>

  <section>
    <h2>Achievements</h2>
    <pre>${achievements || "—"}</pre>
  </section>

  <footer>
    <p>${email || ""}</p>
    <p>
      ${linkedin ? `LinkedIn: ${linkedin}` : ""}
      ${github ? `<br/>GitHub: ${github}` : ""}
    </p>
    <p>Generated using NovaFolio</p>
  </footer>
</body>
</html>`;

  // ---------- CSS ----------
  const css = `
body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 0;
  background: #f9f9fb;
}
header {
  background: #6a0dad;
  color: white;
  padding: 2rem;
  text-align: center;
}
section {
  padding: 1.5rem;
}
footer {
  background: #eee;
  padding: 1rem;
  text-align: center;
}
`;

  // ---------- README ----------
  const readme = `
NovaFolio – Student Portfolio

How to deploy:
1. Go to https://vercel.com
2. Click "New Project"
3. Upload this folder or ZIP
4. Done 🎉
`;

  folder.file("index.html", html);
  folder.file("style.css", css);
  folder.file("README.md", readme);

  const blob = await zip.generateAsync({ type: "blob" });
  saveAs(blob, `${fullName || "portfolio"}.zip`);
}
