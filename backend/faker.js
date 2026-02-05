import { faker } from '@faker-js/faker';
import fs from 'fs';

let sql = "";

for (let i = 1; i <= 40; i++) {
  const name = faker.person.fullName();
  const exp = faker.number.int({ min: 1, max: 15 });
  const skills = faker.helpers.arrayElements(
    ["Leadership","Safety","Recycling","Operations","Communication"],
    3
  ).join(",");

  const c1 = faker.number.int({ min: 50, max: 100 });
  const c2 = faker.number.int({ min: 50, max: 100 });
  const c3 = faker.number.int({ min: 50, max: 100 });

  sql += `INSERT INTO candidates(name,experience,skills)
VALUES('${name}',${exp},'${skills}');\n`;

  sql += `INSERT INTO evaluations(candidate_id,crisis_score,sustainability_score,motivation_score)
VALUES(${i},${c1},${c2},${c3});\n`;
}

fs.writeFileSync("sample.sql", sql);
