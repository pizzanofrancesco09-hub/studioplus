import fs from 'fs';

function merge(subjectName, outputFile, partFiles) {
  let allTopics = [];
  for (const f of partFiles) {
    const data = JSON.parse(fs.readFileSync(f, 'utf8'));
    allTopics = allTopics.concat(data.topics);
  }
  // Sort by numeric ID extracted from the id field (e.g. 'it-01' -> 1)
  allTopics.sort((a, b) => {
    const numA = parseInt(a.id.split('-').pop());
    const numB = parseInt(b.id.split('-').pop());
    return numA - numB;
  });
  const result = { subjectName, topics: allTopics };
  fs.writeFileSync(outputFile, JSON.stringify(result, null, 2), 'utf8');
  console.log(outputFile + ': ' + allTopics.length + ' topics');
}

const dir = '/home/ubuntu/workspace/app/src/frontend/public/content/';

merge('Italiano', dir + 'italiano.json', [
  dir + 'italiano-part1.json',
  dir + 'italiano-part2a.json',
  dir + 'italiano-part2b.json'
]);

merge('Storia', dir + 'storia.json', [
  dir + 'storia-part1a.json',
  dir + 'storia-part1b.json',
  dir + 'storia-part2.json'
]);

merge('Matematica', dir + 'matematica.json', [
  dir + 'matematica-part1.json',
  dir + 'matematica-part2.json'
]);

merge('Inglese', dir + 'inglese.json', [
  dir + 'inglese-part1.json',
  dir + 'inglese-part2.json'
]);

merge('Religione', dir + 'religione.json', [
  dir + 'religione-part1a.json',
  dir + 'religione-part1b.json',
  dir + 'religione-part2.json'
]);

merge('Educazione Fisica', dir + 'educazione-fisica.json', [
  dir + 'educazione-fisica-part1a.json',
  dir + 'educazione-fisica-part1b.json',
  dir + 'educazione-fisica-part2.json'
]);

merge('Meccanica', dir + 'meccanica.json', [
  dir + 'meccanica-part1a.json',
  dir + 'meccanica-part1b.json',
  dir + 'meccanica-part2a.json',
  dir + 'meccanica-part2b.json'
]);

merge('Elettrica/Elettronica', dir + 'elettrica-elettronica.json', [
  dir + 'elettrica-elettronica-part1a.json',
  dir + 'elettrica-elettronica-part1b.json',
  dir + 'elettrica-elettronica-part2a.json',
  dir + 'elettrica-elettronica-part2b.json'
]);

merge('Diagnostica e Manutenzione', dir + 'diagnostica.json', [
  dir + 'diagnostica-part1a.json',
  dir + 'diagnostica-part1b.json',
  dir + 'diagnostica-part2a.json',
  dir + 'diagnostica-part2b.json'
]);

// Delete all part files
const partFiles = [
  'italiano-part1.json', 'italiano-part2a.json', 'italiano-part2b.json',
  'storia-part1a.json', 'storia-part1b.json', 'storia-part2.json',
  'matematica-part1.json', 'matematica-part2.json',
  'inglese-part1.json', 'inglese-part2.json',
  'religione-part1a.json', 'religione-part1b.json', 'religione-part2.json',
  'educazione-fisica-part1a.json', 'educazione-fisica-part1b.json', 'educazione-fisica-part2.json',
  'meccanica-part1a.json', 'meccanica-part1b.json', 'meccanica-part2a.json', 'meccanica-part2b.json',
  'elettrica-elettronica-part1a.json', 'elettrica-elettronica-part1b.json', 'elettrica-elettronica-part2a.json', 'elettrica-elettronica-part2b.json',
  'diagnostica-part1a.json', 'diagnostica-part1b.json', 'diagnostica-part2a.json', 'diagnostica-part2b.json',
];

for (const f of partFiles) {
  const path = dir + f;
  if (fs.existsSync(path)) {
    fs.unlinkSync(path);
    console.log('Deleted: ' + f);
  }
}

console.log('Done!');
