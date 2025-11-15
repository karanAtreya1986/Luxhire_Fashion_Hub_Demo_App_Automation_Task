import fs from 'fs';
export function writeCSV(path: string, rows: any[]) {
  const header = "name,created,author\n";
  /**
   * Grabs the value or returns blank if value is null or undefined or empty.
   * Replace any value which already has double quote with two double quotes.
   * This is CSV escaping rule else the text wont be written inside the CSV file.
   * Join will add new line after every row which is captured in the rows array.
   * writeFileSync will override existing if any present.
   */
  const body = rows
    .map(r => {
      const name = (r.name || "").replace(/"/g, '""');
      const created = (r.created || "");
      const author = (r.author || "").replace(/"/g, '""');
      return `"${name}","${created}","${author}"`;
    })
    .join("\n");
  fs.writeFileSync(path, header + body, { encoding: 'utf8' });
}
