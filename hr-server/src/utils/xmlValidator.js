import { exec } from "child_process";
import fs from "fs/promises";
import path from "path";
import os from "os";

export async function validateXMLWithXSD(xmlString, xsdFilename) {
  return new Promise(async (resolve, reject) => {
    try {
      // Chemin absolu vers le XSD dans Docker
      const schemaPath = path.join("/app/src/data/xsd", xsdFilename);

      // Création d'un fichier XML temporaire
      const tmpFile = path.join(os.tmpdir(), `xml-${Date.now()}.xml`);
      await fs.writeFile(tmpFile, xmlString, "utf8");

      const cmd = `xmllint --noout --schema "${schemaPath}" "${tmpFile}"`;

      exec(cmd, async (error, stdout, stderr) => {
        console.log("===== XSD VALIDATION =====");
        console.log("XML FILE:", tmpFile);
        console.log("XSD FILE:", schemaPath);
        console.log("STDOUT:", stdout);
        console.log("STDERR:", stderr);

        await fs.unlink(tmpFile).catch(() => {});

        if (error) {
          reject(new Error(stderr || "Invalid XML"));
        } else {
          resolve(true);
        }
      });
    } catch (err) {
      reject(err);
    }
  });
}
