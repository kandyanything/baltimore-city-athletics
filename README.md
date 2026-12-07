# City Schools Athletics

Baltimore City Public Schools Interscholastic Athletics site, built on the Athlitiq Platinum template.

- `data/members.json`: the 20 high school programs (crest, schedule, Emergency Action Plan, athletic trainer)
- `data/leadership.json`: Office of Interscholastic Athletics staff
- `data/slides.json`: homepage photos (empty until City Schools photos are added)
- `data/partners.json`: sponsor slots (sample ads, switched off)
- `scripts/`: schedule build from each school's DigitalSports calendar, run every three hours by `.github/workflows/schedule.yml`
- `.github/workflows/fetch-logos.yml`: pulls school crests from the current district site
