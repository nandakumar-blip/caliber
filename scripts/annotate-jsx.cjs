const fs = require('fs');
const path = require('path');
const root = path.join(process.cwd(), 'src');
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (entry.isFile() && full.endsWith('.jsx')) {
      let text = fs.readFileSync(full, 'utf8');
      const lines = text.split(/\r?\n/);
      let changed = false;
      if (!text.startsWith('// File:')) {
        const filename = path.basename(full);
        let desc = 'React component file';
        switch (filename) {
          case 'App.jsx': desc = 'Main application routing shell'; break;
          case 'main.jsx': desc = 'React entry point and router provider'; break;
          case 'Header.jsx': desc = 'Site header and navigation component'; break;
          case 'Footer.jsx': desc = 'Site footer component'; break;
          case 'Loader.jsx': desc = 'Loader component displayed during page interactions'; break;
          case 'SectionTitle.jsx': desc = 'Section heading component with title and subtitle'; break;
          case 'ContactForm.jsx': desc = 'Contact form component for user inquiries'; break;
          case 'CTASection.jsx': desc = 'Call-to-action section component'; break;
          case 'Breadcrumb.jsx': desc = 'Breadcrumb navigation component'; break;
          case 'BlogCard.jsx': desc = 'Blog post preview card component'; break;
          case 'Home.jsx': desc = 'Homepage content sections and layout'; break;
          case 'About.jsx': desc = 'About page content and company story sections'; break;
          case 'Services.jsx': desc = 'Services page listing staffing solutions'; break;
          case 'Industries.jsx': desc = 'Industries page highlighting verticals served'; break;
          case 'Jobs.jsx': desc = 'Jobs listing page with search filters'; break;
          case 'JobDetail.jsx': desc = 'Detail page for individual job listings'; break;
          case 'Employers.jsx': desc = 'Employer-focused staffing solutions page'; break;
          case 'Candidates.jsx': desc = 'Candidate services and career guidance page'; break;
          case 'Testimonials.jsx': desc = 'Testimonials page with client and candidate reviews'; break;
          case 'SuccessStories.jsx': desc = 'Success stories and case study page'; break;
          case 'Blog.jsx': desc = 'Blog listing and resources page'; break;
          case 'Contact.jsx': desc = 'Contact page with contact info and form'; break;
          default:
            if (filename.endsWith('Card.jsx')) desc = 'Reusable card component';
        }
        lines.unshift(`// File: ${filename}`, `// Description: ${desc}`);
        changed = true;
      }
      const newLines = [];
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (/^function\s+\w+\s*\(/.test(line) && (i === 0 || !lines[i-1].trim().startsWith('// Function:'))) {
          const comp = line.match(/^function\s+(\w+)\s*\(/)[1];
          newLines.push(`// Function: ${comp} component definition`);
          newLines.push(line);
          changed = true;
          continue;
        }
        if (line.trim() === 'return (' && (i === 0 || !lines[i-1].trim().startsWith('// Render:'))) {
          const indent = line.slice(0, line.indexOf('return'));
          newLines.push(`${indent}// Render: component JSX structure`);
          newLines.push(line);
          changed = true;
          continue;
        }
        newLines.push(line);
      }
      let finalLines = newLines;
      const base = path.basename(full);
      if (['About.jsx', 'Services.jsx', 'Industries.jsx', 'Jobs.jsx', 'Contact.jsx'].includes(base)) {
        const pageLines = [];
        const markers = [
          { match: '<SectionTitle title="About EliteTalent"', comment: '        // Page Header: About section title and subtitle' },
          { match: '<SectionTitle title="Comprehensive Recruitment Services"', comment: '        // Page Header: Services section title and subtitle' },
          { match: '<SectionTitle title="Industries Served"', comment: '        // Page Header: Industries section title and subtitle' },
          { match: '<SectionTitle title="Jobs & Careers"', comment: '        // Page Header: Jobs page title and filter section' },
          { match: '<SectionTitle title="Contact Us"', comment: '          // Page Header: Contact page heading and subtitle' }
        ];
        for (let j = 0; j < finalLines.length; j++) {
          const line = finalLines[j];
          let inserted = false;
          for (const marker of markers) {
            if (line.includes(marker.match) && (pageLines.length === 0 || pageLines[pageLines.length - 1].trim() !== marker.comment)) {
              pageLines.push(marker.comment);
              pageLines.push(line);
              inserted = true;
              break;
            }
          }
          if (!inserted) pageLines.push(line);
        }
        finalLines = pageLines;
        changed = true;
      }
      if (changed) {
        fs.writeFileSync(full, finalLines.join('\n'), 'utf8');
        console.log('Updated', full);
      }
    }
  }
}
walk(root);
