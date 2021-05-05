const fs = require("fs");
const path = require("path");

const DIR = "files";

const OUTPUT = ".";

const previousWrittenFiles = fs.existsSync(".parsecache")
  ? fs.readFileSync(".parsecache", "utf-8").split(", ")
  : [];


for (const file of previousWrittenFiles) {
  const filePath = path.resolve(__dirname, OUTPUT, file);

  if (fs.existsSync(filePath)) {
    fs.rmSync(filePath);
  }
}

const parseAndResolve = (content) => {
  const matches = content.match(/{{.*}}/gi);

  if (!matches) {
    return content;
  }

  for (const match of matches) {
    const fileName = match.slice(2, -2);

    let matchContent = fs.readFileSync(
      path.resolve(__dirname, DIR, fileName),
      "utf8"
    );

    if (matchContent.startsWith(".ignore")) {
      matchContent = matchContent.slice(9).slice(0, -1);
    }

    content = content.replace(new RegExp(match), matchContent);
  }

  return content;
};

const files = fs
  .readdirSync(DIR, "utf-8")
  .map((file) => {
    return {
      file,
      content: fs.readFileSync(path.resolve(__dirname, DIR, file), "utf-8"),
    };
  })
  .filter((body) => {
    return !body.content.startsWith(".ignore");
  })
  .map((body) => {
    return {
      file: body.file,
      content: parseAndResolve(body.content),
    };
  });

if (!fs.existsSync(OUTPUT)) {
  fs.mkdirSync(OUTPUT);
}

for (const file of files) {
  fs.writeFileSync(path.resolve(__dirname, OUTPUT, file.file), file.content, {
    encoding: "utf-8",
  });
}

fs.writeFileSync(".parsecache", files.map((file) => file.file).join(", "));
