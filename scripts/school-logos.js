// City Schools logo matcher. Maps a team name as it appears in a schedule
// (a school's own DigitalSports name, or how another school wrote it as an
// opponent) to the slug in data/schools.json, so the calendar can show the
// crest and every spelling of a school collapses to one name.
const fs = require('fs'), path = require('path');
const raw = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'schools.json'), 'utf8'));
const LIST = raw.schools || raw;

// A name reduced to a comparison key, applied the same way to roster names and
// incoming schedule names so "Western" and "Western High School" agree.
function norm(n) {
    return String(n).toLowerCase().replace(/\([^)]*\)/g, ' ').replace(/\s@\s.*$/, ' ').replace(/&/g, 'and')
        .replace(/\b(high|school|senior|the|of|at|baltimore|city schools|hs|h s)\b/g, ' ')
        .replace(/[^a-z0-9]/g, '');
}

const BY = {};
for (const s of LIST) {
    BY[norm(s.name)] = s.slug;
    if (s.short) BY[norm(s.short)] = s.slug;
}

// Short forms and nicknames schools use for each other.
const ALIAS = {
    citycollege: 'baltimore-city-college', college: 'baltimore-city-college', bcc: 'baltimore-city-college',
    poly: 'baltimore-polytechnic', polytechnic: 'baltimore-polytechnic', polytechnicinstitute: 'baltimore-polytechnic', bpi: 'baltimore-polytechnic',
    benfranklin: 'benjamin-franklin', franklin: 'benjamin-franklin', benjaminfranklinmasonvillecove: 'benjamin-franklin',
    carvervoctech: 'carver', carvervocationaltechnical: 'carver', cvt: 'carver',
    coppin: 'coppin-academy',
    digitalharbor: 'digital-harbor', dh: 'digital-harbor',
    edmondson: 'edmondson-westside', edmondsonwestside: 'edmondson-westside', ewhs: 'edmondson-westside',
    douglass: 'frederick-douglass', fredrickdouglass: 'frederick-douglass',
    greenstreet: 'green-street', gsa: 'green-street',
    lakeclifton: 'reach-lake-clifton', reach: 'reach-lake-clifton', reachlakeclifton: 'reach-lake-clifton', lakecliftonreach: 'reach-lake-clifton', reachpartnership: 'reach-lake-clifton',
    mervo: 'mergenthaler', mergenthalervoctech: 'mergenthaler', mergenthalervocationaltechnical: 'mergenthaler',
    naf: 'naf', nationalacademyfoundation: 'naf',
    dunbar: 'dunbar', pauldunbar: 'dunbar', paullaurencedunbar: 'dunbar', pld: 'dunbar',
    lewis: 'reginald-f-lewis', reginaldlewis: 'reginald-f-lewis', reginaldflewis: 'reginald-f-lewis', rfl: 'reginald-f-lewis',
    southwesternmultiplex: 'southwestern', southwestern: 'southwestern',
    western: 'western',
    acce: 'acce', academyforcollegeandcareerexploration: 'acce',
    cityneighbors: 'city-neighbors',
    forestpark: 'forest-park',
    patterson: 'patterson',
};

function logoSlug(name) { const k = norm(name); return BY[k] || ALIAS[k] || null; }
module.exports = { logoSlug, norm };
